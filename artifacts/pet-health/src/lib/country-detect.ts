// Client-side country detection via browser timezone.
// Works behind any proxy or CDN — no API call needed.

const TZ_TO_COUNTRY: Record<string, string> = {
  "America/Lima": "PE",
  "America/Bogota": "CO",
  "America/Mexico_City": "MX", "America/Monterrey": "MX", "America/Merida": "MX",
  "America/Cancun": "MX", "America/Chihuahua": "MX", "America/Hermosillo": "MX",
  "America/Mazatlan": "MX", "America/Ojinaga": "MX", "America/Tijuana": "MX",
  "America/Santiago": "CL",
  "America/Argentina/Buenos_Aires": "AR", "America/Argentina/Cordoba": "AR",
  "America/Argentina/Mendoza": "AR", "America/Argentina/Tucuman": "AR",
  "America/Argentina/Salta": "AR", "America/Argentina/Jujuy": "AR",
  "America/Argentina/Rio_Gallegos": "AR", "America/Argentina/Ushuaia": "AR",
  "America/Guayaquil": "EC",
  "America/La_Paz": "BO",
  "America/Montevideo": "UY",
  "America/Asuncion": "PY",
  "America/Caracas": "VE",
  "America/Sao_Paulo": "BR", "America/Manaus": "BR", "America/Belem": "BR",
  "America/Fortaleza": "BR", "America/Recife": "BR", "America/Bahia": "BR",
  "America/Maceio": "BR", "America/Noronha": "BR", "America/Cuiaba": "BR",
  "America/Porto_Velho": "BR", "America/Boa_Vista": "BR", "America/Santarem": "BR",
  "America/Panama": "PA",
  "America/Costa_Rica": "CR",
  "America/Guatemala": "GT",
  "America/El_Salvador": "SV",
  "America/Tegucigalpa": "HN",
  "America/Managua": "NI",
  "America/Santo_Domingo": "DO",
  "America/Havana": "CU",
};

export function detectCountryCode(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return TZ_TO_COUNTRY[tz] ?? "XX";
  } catch {
    return "XX";
  }
}
