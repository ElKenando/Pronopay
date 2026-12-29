import 'dart:convert';
import 'package:dio/dio.dart';
import '../domain/profile_model.dart';

/// Connexion du client avec son ID 1xBet et son numéro WhatsApp.
/// L'ID 1xBet sera vérifié via l'API 1xBet (à venir).
/// Le numéro WhatsApp est vérifié par un code 4 chiffres envoyé via
/// l'API Twilio WhatsApp (ou tout service compatible).
class ProfileService {
  final Dio _dio;
  ProfileService(this._dio);

  // ============================================================
  // Configuration Twilio WhatsApp — remplir avec vos credentials
  // https://console.twilio.com → Account SID / Auth Token
  // Laisser vide pour rester en mode simulé (code affiché dans l'app).
  // ============================================================
  static const String twilioAccountSid = '';
  static const String twilioAuthToken = '';
  static const String twilioWhatsAppFrom = 'whatsapp:+14155238886';

  /// Envoie un code de vérification 4 chiffres par WhatsApp.
  /// Retourne true si l'envoi a réussi (ou si l'API n'est pas
  /// configurée : mode simulé, le code est affiché dans l'app).
  Future<bool> sendWhatsAppCode(String toNumber, String code) async {
    if (twilioAccountSid.isEmpty || twilioAuthToken.isEmpty) {
      // API non configurée : mode simulé, pas d'envoi réel.
      return true;
    }
    try {
      final dio = Dio(BaseOptions(
        baseUrl: 'https://api.twilio.com',
        connectTimeout: const Duration(seconds: 10),
        validateStatus: (s) => s != null && s >= 200 && s < 300,
      ));
      final credentials =
          base64Encode(utf8.encode('$twilioAccountSid:$twilioAuthToken'));
      await dio.post(
        '/2010-04-01/Accounts/$twilioAccountSid/Messages.json',
        data: {
          'From': twilioWhatsAppFrom,
          'To': 'whatsapp:$toNumber',
          'Body': 'Votre code de vérification 1XRECHARGE : $code',
        },
        options: Options(
          headers: {
            'Authorization': 'Basic $credentials',
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        ),
      );
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Vérification de l'ID 1xBet (API 1xBet à venir).
  /// En attendant : accepte tout ID non vide.
  Future<bool> verifyPlayerId(String playerId) async {
    return playerId.trim().isNotEmpty;
  }

  Future<UserProfile> login({required String playerId, required String whatsappNumber}) async {
    try {
      final res = await _dio.post('/api/v1/auth/login', data: {'playerId': playerId, 'whatsapp': whatsappNumber});
      if (res.data is Map) {
        return UserProfile.fromJson(
          Map<String, dynamic>.from(res.data as Map),
          fallbackPlayerId: playerId,
          fallbackWhatsapp: whatsappNumber,
        );
      }
    } catch (_) {
      // Backend pas encore disponible : profil de démonstration ci-dessous.
    }
    return UserProfile(
      playerId: playerId,
      whatsappNumber: whatsappNumber,
      promoWalletBalanceFcfa: 12500,
      godchildrenCount: 12,
      pointsAvailable: 2500,
    );
  }
}
