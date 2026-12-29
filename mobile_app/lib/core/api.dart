import 'package:dio/dio.dart';

final api = Dio(BaseOptions(
  baseUrl: 'https://api.pronopay.example',
  validateStatus: (s) => s != null && s >= 200 && s < 300,
));