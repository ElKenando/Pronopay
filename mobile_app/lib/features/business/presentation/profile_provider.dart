import 'dart:math';
import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/config/language_provider.dart';
import '../data/profile_service.dart';
import '../domain/profile_model.dart';

class ProfileState {
  final UserProfile? profile;
  final bool loading;
  final String? error;
  // Pour le flux de vérification WhatsApp
  final bool awaitingWhatsAppCode;
  final String? pendingPlayerId;
  final String? pendingWhatsapp;

  const ProfileState({
    this.profile,
    this.loading = false,
    this.error,
    this.awaitingWhatsAppCode = false,
    this.pendingPlayerId,
    this.pendingWhatsapp,
  });

  ProfileState copyWith({
    UserProfile? profile,
    bool? loading,
    String? error,
    bool? awaitingWhatsAppCode,
    String? pendingPlayerId,
    String? pendingWhatsapp,
  }) {
    return ProfileState(
      profile: profile ?? this.profile,
      loading: loading ?? this.loading,
      error: error ?? this.error,
      awaitingWhatsAppCode: awaitingWhatsAppCode ?? this.awaitingWhatsAppCode,
      pendingPlayerId: pendingPlayerId ?? this.pendingPlayerId,
      pendingWhatsapp: pendingWhatsapp ?? this.pendingWhatsapp,
    );
  }
}

class ProfileController extends Notifier<ProfileState> {
  static const _kPlayerId = 'profile_player_id';
  static const _kWhatsapp = 'profile_whatsapp';
  static const _kPromoBalance = 'profile_promo_balance';
  static const _kGodchildren = 'profile_godchildren';
  static const _kPoints = 'profile_points';

  // Code de vérification WhatsApp simulé (1234)
  static const String simCode = '1234';

  // Code généré aléatoirement lors du login (pour vérification réelle via WhatsApp)
  String? _generatedCode;

  /// Code à afficher à l'écran de vérification (réel si envoyé, sinon simulé)
  String? get demoCode => _generatedCode ?? simCode;

  @override
  ProfileState build() {
    final prefs = ref.read(sharedPreferencesProvider);
    final playerId = prefs.getString(_kPlayerId);
    final whatsapp = prefs.getString(_kWhatsapp);
    if (playerId == null || whatsapp == null) return const ProfileState();
    return ProfileState(
      profile: UserProfile(
        playerId: playerId,
        whatsappNumber: whatsapp,
        promoWalletBalanceFcfa: prefs.getInt(_kPromoBalance) ?? 0,
        godchildrenCount: prefs.getInt(_kGodchildren) ?? 0,
        pointsAvailable: prefs.getInt(_kPoints) ?? 0,
      ),
    );
  }

  Future<bool> login(String playerId, String whatsappNumber) async {
    // 1. Vérifier que l'ID est non vide
    if (playerId.trim().isEmpty) {
      state = const ProfileState(error: 'invalid_player_id');
      return false;
    }
    // 2. Générer un code 4 chiffres aléatoire
    final code = Random().nextInt(10000).toString();
    _generatedCode = code;
    // 3. Envoyer le code WhatsApp via API Twilio
    final sent = await ProfileService(Dio()).sendWhatsAppCode(whatsappNumber, code);
    if (!sent) {
      state = ProfileState(
        error: 'whatsapp_failed',
        loading: false,
        awaitingWhatsAppCode: true,
        pendingPlayerId: playerId,
        pendingWhatsapp: whatsappNumber,
      );
      return false;
    }
    state = ProfileState(
      loading: false,
      awaitingWhatsAppCode: true,
      pendingPlayerId: playerId,
      pendingWhatsapp: whatsappNumber,
    );
    return true;
  }

  Future<bool> verifyWhatsAppCode(String code) async {
    final current = state;
    if (!current.awaitingWhatsAppCode || current.pendingPlayerId == null || current.pendingWhatsapp == null) {
      state = current.copyWith(error: 'no_pending_verification');
      return false;
    }
    final expectedCode = _generatedCode ?? simCode;
    if (code != expectedCode) {
      state = current.copyWith(error: 'invalid_code');
      return false;
    }
    // Code correct -> connecter l'utilisateur
    state = ProfileState(loading: true);
    try {
      final dio = Dio(BaseOptions(baseUrl: 'https://api.pronopay.example', connectTimeout: const Duration(seconds: 5)));
      final profile = await ProfileService(dio).login(
        playerId: current.pendingPlayerId!,
        whatsappNumber: current.pendingWhatsapp!,
      );
      final prefs = ref.read(sharedPreferencesProvider);
      await prefs.setString(_kPlayerId, profile.playerId);
      await prefs.setString(_kWhatsapp, profile.whatsappNumber);
      await prefs.setInt(_kPromoBalance, profile.promoWalletBalanceFcfa);
      await prefs.setInt(_kGodchildren, profile.godchildrenCount);
      await prefs.setInt(_kPoints, profile.pointsAvailable);
      state = ProfileState(profile: profile);
      return true;
    } catch (_) {
      state = ProfileState(error: 'login_failed');
      return false;
    }
  }

  void cancelWhatsAppVerification() {
    state = ProfileState(profile: state.profile);
  }

  Future<void> logout() async {
    state = const ProfileState();
    final prefs = ref.read(sharedPreferencesProvider);
    await prefs.remove(_kPlayerId);
    await prefs.remove(_kWhatsapp);
    await prefs.remove(_kPromoBalance);
    await prefs.remove(_kGodchildren);
    await prefs.remove(_kPoints);
  }
}

final profileProvider = NotifierProvider<ProfileController, ProfileState>(ProfileController.new);
