

'use strict';

const ALL_COUNTRIES = [{"cca2":"AF","name":{"common":"Afghanistan"}},{"cca2":"AL","name":{"common":"Albania"}},{"cca2":"DZ","name":{"common":"Algeria"}},{"cca2":"AS","name":{"common":"American Samoa"}},{"cca2":"AD","name":{"common":"Andorra"}},{"cca2":"AO","name":{"common":"Angola"}},{"cca2":"AI","name":{"common":"Anguilla"}},{"cca2":"AQ","name":{"common":"Antarctica"}},{"cca2":"AG","name":{"common":"Antigua and Barbuda"}},{"cca2":"AR","name":{"common":"Argentina"}},{"cca2":"AM","name":{"common":"Armenia"}},{"cca2":"AW","name":{"common":"Aruba"}},{"cca2":"AU","name":{"common":"Australia"}},{"cca2":"AT","name":{"common":"Austria"}},{"cca2":"AZ","name":{"common":"Azerbaijan"}},{"cca2":"BS","name":{"common":"Bahamas"}},{"cca2":"BH","name":{"common":"Bahrain"}},{"cca2":"BD","name":{"common":"Bangladesh"}},{"cca2":"BB","name":{"common":"Barbados"}},{"cca2":"BY","name":{"common":"Belarus"}},{"cca2":"BE","name":{"common":"Belgium"}},{"cca2":"BZ","name":{"common":"Belize"}},{"cca2":"BJ","name":{"common":"Benin"}},{"cca2":"BM","name":{"common":"Bermuda"}},{"cca2":"BT","name":{"common":"Bhutan"}},{"cca2":"BO","name":{"common":"Bolivia"}},{"cca2":"BQ","name":{"common":"Bonaire, Sint Eustatius and Saba"}},{"cca2":"BA","name":{"common":"Bosnia and Herzegovina"}},{"cca2":"BW","name":{"common":"Botswana"}},{"cca2":"BV","name":{"common":"Bouvet Island"}},{"cca2":"BR","name":{"common":"Brazil"}},{"cca2":"IO","name":{"common":"British Indian Ocean Territory"}},{"cca2":"BN","name":{"common":"Brunei Darussalam"}},{"cca2":"BG","name":{"common":"Bulgaria"}},{"cca2":"BF","name":{"common":"Burkina Faso"}},{"cca2":"BI","name":{"common":"Burundi"}},{"cca2":"CV","name":{"common":"Cabo Verde"}},{"cca2":"KH","name":{"common":"Cambodia"}},{"cca2":"CM","name":{"common":"Cameroon"}},{"cca2":"CA","name":{"common":"Canada"}},{"cca2":"KY","name":{"common":"Cayman Islands"}},{"cca2":"CF","name":{"common":"Central African Republic"}},{"cca2":"TD","name":{"common":"Chad"}},{"cca2":"CL","name":{"common":"Chile"}},{"cca2":"CN","name":{"common":"China"}},{"cca2":"CX","name":{"common":"Christmas Island"}},{"cca2":"CC","name":{"common":"Cocos (Keeling) Islands"}},{"cca2":"CO","name":{"common":"Colombia"}},{"cca2":"KM","name":{"common":"Comoros"}},{"cca2":"CG","name":{"common":"Congo"}},{"cca2":"CD","name":{"common":"Congo, The Democratic Republic of the"}},{"cca2":"CK","name":{"common":"Cook Islands"}},{"cca2":"CR","name":{"common":"Costa Rica"}},{"cca2":"HR","name":{"common":"Croatia"}},{"cca2":"CU","name":{"common":"Cuba"}},{"cca2":"CW","name":{"common":"Curaçao"}},{"cca2":"CY","name":{"common":"Cyprus"}},{"cca2":"CZ","name":{"common":"Czechia"}},{"cca2":"CI","name":{"common":"Côte d'Ivoire"}},{"cca2":"DK","name":{"common":"Denmark"}},{"cca2":"DJ","name":{"common":"Djibouti"}},{"cca2":"DM","name":{"common":"Dominica"}},{"cca2":"DO","name":{"common":"Dominican Republic"}},{"cca2":"EC","name":{"common":"Ecuador"}},{"cca2":"EG","name":{"common":"Egypt"}},{"cca2":"SV","name":{"common":"El Salvador"}},{"cca2":"GQ","name":{"common":"Equatorial Guinea"}},{"cca2":"ER","name":{"common":"Eritrea"}},{"cca2":"EE","name":{"common":"Estonia"}},{"cca2":"SZ","name":{"common":"Eswatini"}},{"cca2":"ET","name":{"common":"Ethiopia"}},{"cca2":"FK","name":{"common":"Falkland Islands (Malvinas)"}},{"cca2":"FO","name":{"common":"Faroe Islands"}},{"cca2":"FJ","name":{"common":"Fiji"}},{"cca2":"FI","name":{"common":"Finland"}},{"cca2":"FR","name":{"common":"France"}},{"cca2":"GF","name":{"common":"French Guiana"}},{"cca2":"PF","name":{"common":"French Polynesia"}},{"cca2":"TF","name":{"common":"French Southern Territories"}},{"cca2":"GA","name":{"common":"Gabon"}},{"cca2":"GM","name":{"common":"Gambia"}},{"cca2":"GE","name":{"common":"Georgia"}},{"cca2":"DE","name":{"common":"Germany"}},{"cca2":"GH","name":{"common":"Ghana"}},{"cca2":"GI","name":{"common":"Gibraltar"}},{"cca2":"GR","name":{"common":"Greece"}},{"cca2":"GL","name":{"common":"Greenland"}},{"cca2":"GD","name":{"common":"Grenada"}},{"cca2":"GP","name":{"common":"Guadeloupe"}},{"cca2":"GU","name":{"common":"Guam"}},{"cca2":"GT","name":{"common":"Guatemala"}},{"cca2":"GG","name":{"common":"Guernsey"}},{"cca2":"GN","name":{"common":"Guinea"}},{"cca2":"GW","name":{"common":"Guinea-Bissau"}},{"cca2":"GY","name":{"common":"Guyana"}},{"cca2":"HT","name":{"common":"Haiti"}},{"cca2":"HM","name":{"common":"Heard Island and McDonald Islands"}},{"cca2":"VA","name":{"common":"Holy See (Vatican City State)"}},{"cca2":"HN","name":{"common":"Honduras"}},{"cca2":"HK","name":{"common":"Hong Kong"}},{"cca2":"HU","name":{"common":"Hungary"}},{"cca2":"IS","name":{"common":"Iceland"}},{"cca2":"IN","name":{"common":"India"}},{"cca2":"ID","name":{"common":"Indonesia"}},{"cca2":"IR","name":{"common":"Iran"}},{"cca2":"IQ","name":{"common":"Iraq"}},{"cca2":"IE","name":{"common":"Ireland"}},{"cca2":"IM","name":{"common":"Isle of Man"}},{"cca2":"IL","name":{"common":"Israel"}},{"cca2":"IT","name":{"common":"Italy"}},{"cca2":"JM","name":{"common":"Jamaica"}},{"cca2":"JP","name":{"common":"Japan"}},{"cca2":"JE","name":{"common":"Jersey"}},{"cca2":"JO","name":{"common":"Jordan"}},{"cca2":"KZ","name":{"common":"Kazakhstan"}},{"cca2":"KE","name":{"common":"Kenya"}},{"cca2":"KI","name":{"common":"Kiribati"}},{"cca2":"KW","name":{"common":"Kuwait"}},{"cca2":"KG","name":{"common":"Kyrgyzstan"}},{"cca2":"LA","name":{"common":"Laos"}},{"cca2":"LV","name":{"common":"Latvia"}},{"cca2":"LB","name":{"common":"Lebanon"}},{"cca2":"LS","name":{"common":"Lesotho"}},{"cca2":"LR","name":{"common":"Liberia"}},{"cca2":"LY","name":{"common":"Libya"}},{"cca2":"LI","name":{"common":"Liechtenstein"}},{"cca2":"LT","name":{"common":"Lithuania"}},{"cca2":"LU","name":{"common":"Luxembourg"}},{"cca2":"MO","name":{"common":"Macao"}},{"cca2":"MG","name":{"common":"Madagascar"}},{"cca2":"MW","name":{"common":"Malawi"}},{"cca2":"MY","name":{"common":"Malaysia"}},{"cca2":"MV","name":{"common":"Maldives"}},{"cca2":"ML","name":{"common":"Mali"}},{"cca2":"MT","name":{"common":"Malta"}},{"cca2":"MH","name":{"common":"Marshall Islands"}},{"cca2":"MQ","name":{"common":"Martinique"}},{"cca2":"MR","name":{"common":"Mauritania"}},{"cca2":"MU","name":{"common":"Mauritius"}},{"cca2":"YT","name":{"common":"Mayotte"}},{"cca2":"MX","name":{"common":"Mexico"}},{"cca2":"FM","name":{"common":"Micronesia, Federated States of"}},{"cca2":"MD","name":{"common":"Moldova"}},{"cca2":"MC","name":{"common":"Monaco"}},{"cca2":"MN","name":{"common":"Mongolia"}},{"cca2":"ME","name":{"common":"Montenegro"}},{"cca2":"MS","name":{"common":"Montserrat"}},{"cca2":"MA","name":{"common":"Morocco"}},{"cca2":"MZ","name":{"common":"Mozambique"}},{"cca2":"MM","name":{"common":"Myanmar"}},{"cca2":"NA","name":{"common":"Namibia"}},{"cca2":"NR","name":{"common":"Nauru"}},{"cca2":"NP","name":{"common":"Nepal"}},{"cca2":"NL","name":{"common":"Netherlands"}},{"cca2":"NC","name":{"common":"New Caledonia"}},{"cca2":"NZ","name":{"common":"New Zealand"}},{"cca2":"NI","name":{"common":"Nicaragua"}},{"cca2":"NE","name":{"common":"Niger"}},{"cca2":"NG","name":{"common":"Nigeria"}},{"cca2":"NU","name":{"common":"Niue"}},{"cca2":"NF","name":{"common":"Norfolk Island"}},{"cca2":"KP","name":{"common":"North Korea"}},{"cca2":"MK","name":{"common":"North Macedonia"}},{"cca2":"MP","name":{"common":"Northern Mariana Islands"}},{"cca2":"NO","name":{"common":"Norway"}},{"cca2":"OM","name":{"common":"Oman"}},{"cca2":"PK","name":{"common":"Pakistan"}},{"cca2":"PW","name":{"common":"Palau"}},{"cca2":"PS","name":{"common":"Palestine, State of"}},{"cca2":"PA","name":{"common":"Panama"}},{"cca2":"PG","name":{"common":"Papua New Guinea"}},{"cca2":"PY","name":{"common":"Paraguay"}},{"cca2":"PE","name":{"common":"Peru"}},{"cca2":"PH","name":{"common":"Philippines"}},{"cca2":"PN","name":{"common":"Pitcairn"}},{"cca2":"PL","name":{"common":"Poland"}},{"cca2":"PT","name":{"common":"Portugal"}},{"cca2":"PR","name":{"common":"Puerto Rico"}},{"cca2":"QA","name":{"common":"Qatar"}},{"cca2":"RO","name":{"common":"Romania"}},{"cca2":"RU","name":{"common":"Russian Federation"}},{"cca2":"RW","name":{"common":"Rwanda"}},{"cca2":"RE","name":{"common":"Réunion"}},{"cca2":"BL","name":{"common":"Saint Barthélemy"}},{"cca2":"SH","name":{"common":"Saint Helena, Ascension and Tristan da Cunha"}},{"cca2":"KN","name":{"common":"Saint Kitts and Nevis"}},{"cca2":"LC","name":{"common":"Saint Lucia"}},{"cca2":"MF","name":{"common":"Saint Martin (French part)"}},{"cca2":"PM","name":{"common":"Saint Pierre and Miquelon"}},{"cca2":"VC","name":{"common":"Saint Vincent and the Grenadines"}},{"cca2":"WS","name":{"common":"Samoa"}},{"cca2":"SM","name":{"common":"San Marino"}},{"cca2":"ST","name":{"common":"Sao Tome and Principe"}},{"cca2":"SA","name":{"common":"Saudi Arabia"}},{"cca2":"SN","name":{"common":"Senegal"}},{"cca2":"RS","name":{"common":"Serbia"}},{"cca2":"SC","name":{"common":"Seychelles"}},{"cca2":"SL","name":{"common":"Sierra Leone"}},{"cca2":"SG","name":{"common":"Singapore"}},{"cca2":"SX","name":{"common":"Sint Maarten (Dutch part)"}},{"cca2":"SK","name":{"common":"Slovakia"}},{"cca2":"SI","name":{"common":"Slovenia"}},{"cca2":"SB","name":{"common":"Solomon Islands"}},{"cca2":"SO","name":{"common":"Somalia"}},{"cca2":"ZA","name":{"common":"South Africa"}},{"cca2":"GS","name":{"common":"South Georgia and the South Sandwich Islands"}},{"cca2":"KR","name":{"common":"South Korea"}},{"cca2":"SS","name":{"common":"South Sudan"}},{"cca2":"ES","name":{"common":"Spain"}},{"cca2":"LK","name":{"common":"Sri Lanka"}},{"cca2":"SD","name":{"common":"Sudan"}},{"cca2":"SR","name":{"common":"Suriname"}},{"cca2":"SJ","name":{"common":"Svalbard and Jan Mayen"}},{"cca2":"SE","name":{"common":"Sweden"}},{"cca2":"CH","name":{"common":"Switzerland"}},{"cca2":"SY","name":{"common":"Syria"}},{"cca2":"TW","name":{"common":"Taiwan"}},{"cca2":"TJ","name":{"common":"Tajikistan"}},{"cca2":"TZ","name":{"common":"Tanzania"}},{"cca2":"TH","name":{"common":"Thailand"}},{"cca2":"TL","name":{"common":"Timor-Leste"}},{"cca2":"TG","name":{"common":"Togo"}},{"cca2":"TK","name":{"common":"Tokelau"}},{"cca2":"TO","name":{"common":"Tonga"}},{"cca2":"TT","name":{"common":"Trinidad and Tobago"}},{"cca2":"TN","name":{"common":"Tunisia"}},{"cca2":"TM","name":{"common":"Turkmenistan"}},{"cca2":"TC","name":{"common":"Turks and Caicos Islands"}},{"cca2":"TV","name":{"common":"Tuvalu"}},{"cca2":"TR","name":{"common":"Türkiye"}},{"cca2":"UG","name":{"common":"Uganda"}},{"cca2":"UA","name":{"common":"Ukraine"}},{"cca2":"AE","name":{"common":"United Arab Emirates"}},{"cca2":"GB","name":{"common":"United Kingdom"}},{"cca2":"US","name":{"common":"United States"}},{"cca2":"UM","name":{"common":"United States Minor Outlying Islands"}},{"cca2":"UY","name":{"common":"Uruguay"}},{"cca2":"UZ","name":{"common":"Uzbekistan"}},{"cca2":"VU","name":{"common":"Vanuatu"}},{"cca2":"VE","name":{"common":"Venezuela"}},{"cca2":"VN","name":{"common":"Vietnam"}},{"cca2":"VG","name":{"common":"Virgin Islands, British"}},{"cca2":"VI","name":{"common":"Virgin Islands, U.S."}},{"cca2":"WF","name":{"common":"Wallis and Futuna"}},{"cca2":"EH","name":{"common":"Western Sahara"}},{"cca2":"YE","name":{"common":"Yemen"}},{"cca2":"ZM","name":{"common":"Zambia"}},{"cca2":"ZW","name":{"common":"Zimbabwe"}},{"cca2":"AX","name":{"common":"Åland Islands"}}];



const COUNTRY_LOCALE_OVERRIDES = {
  EG: 'ar-EG', SA: 'ar-SA', AE: 'ar-AE', KW: 'ar-KW', QA: 'ar-QA', BH: 'ar-BH', OM: 'ar-OM', JO: 'ar-JO',
  LB: 'ar-LB', MA: 'ar-MA', TN: 'ar-TN', DZ: 'ar-DZ', LY: 'ar-LY', SD: 'ar-SD', IQ: 'ar-IQ', SY: 'ar-SY', YE: 'ar-YE',
  FR: 'fr-FR', DE: 'de-DE', ES: 'es-ES', IT: 'it-IT', PT: 'pt-PT', BR: 'pt-BR', NL: 'nl-NL', BE: 'nl-BE',
  CN: 'zh-CN', JP: 'ja-JP', KR: 'ko-KR', RU: 'ru-RU', GR: 'el-GR', TR: 'tr-TR', IN: 'hi-IN', PK: 'ur-PK', BD: 'bn-BD',
  TH: 'th-TH', VN: 'vi-VN', ID: 'id-ID', MY: 'ms-MY', IR: 'fa-IR', IL: 'he-IL'
};

const HOLIDAY_LOCAL_NAMES = {
  EG: {
    "new year's day": 'رأس السنة الميلادية',
    'orthodox christmas day': 'عيد الميلاد المجيد',
    'coptic christmas': 'عيد الميلاد المجيد',
    'coptic christmas day': 'عيد الميلاد المجيد',
    'revolution day january 25': 'عيد ثورة 25 يناير',
    '25 january revolution': 'عيد ثورة 25 يناير',
    'revolution day': 'عيد الثورة',
    'eid al-fitr': 'عيد الفطر المبارك',
    'eid al fitr': 'عيد الفطر المبارك',
    'end of ramadan': 'عيد الفطر المبارك',
    'sinai liberation day': 'عيد تحرير سيناء',
    'labour day': 'عيد العمال',
    'labor day': 'عيد العمال',
    "international workers' day": 'عيد العمال',
    'eid al-adha': 'عيد الأضحى المبارك',
    'eid al adha': 'عيد الأضحى المبارك',
    'feast of sacrifice': 'عيد الأضحى المبارك',
    'june 30 revolution': 'ثورة 30 يونيو',
    '30 june revolution': 'ثورة 30 يونيو',
    'revolution day july 23': 'عيد ثورة 23 يوليو',
    '23 july revolution': 'عيد ثورة 23 يوليو',
    'armed forces day': 'عيد القوات المسلحة',
    'october war victory day': 'عيد القوات المسلحة',
    'coptic easter sunday': 'عيد القيامة المجيد',
    'sham el nessim': 'شم النسيم',
    'islamic new year': 'رأس السنة الهجرية',
    "prophet's birthday": 'المولد النبوي الشريف',
    'mawlid': 'المولد النبوي الشريف'
  },
  SA: {
    'eid al-fitr': 'عيد الفطر المبارك',
    'eid al fitr': 'عيد الفطر المبارك',
    'eid al-adha': 'عيد الأضحى المبارك',
    'eid al adha': 'عيد الأضحى المبارك',
    'national day': 'اليوم الوطني',
    'founding day': 'يوم التأسيس'
  },
  AE: {
    'new year': 'رأس السنة الميلادية',
    "new year's day": 'رأس السنة الميلادية',
    'eid al-fitr': 'عيد الفطر المبارك',
    'eid al-adha': 'عيد الأضحى المبارك',
    'national day': 'اليوم الوطني',
    'commemoration day': 'يوم الشهيد',
    'islamic new year': 'رأس السنة الهجرية',
    "prophet's birthday": 'المولد النبوي الشريف'
  },
  US: {
    "new year's day": "New Year's Day",
    'independence day': 'Independence Day',
    'christmas day': 'Christmas Day',
    'thanksgiving day': 'Thanksgiving Day'
  },
  GB: {
    "new year's day": "New Year's Day",
    'christmas day': 'Christmas Day',
    'boxing day': 'Boxing Day'
  }
};

const HOLIDAY_TYPE_LOCAL_NAMES = {
  ar: { Public: 'رسمي', Bank: 'بنكي', School: 'مدرسي', Authorities: 'حكومي', Optional: 'اختياري', Observance: 'مناسبة' },
  fr: { Public: 'Férié', Bank: 'Bancaire', School: 'Scolaire', Optional: 'Optionnel', Observance: 'Commémoration' },
  de: { Public: 'Feiertag', Bank: 'Bankfeiertag', School: 'Schulferien', Optional: 'Optional', Observance: 'Gedenktag' },
  es: { Public: 'Festivo', Bank: 'Bancario', School: 'Escolar', Optional: 'Opcional', Observance: 'Conmemoración' },
  it: { Public: 'Festivo', Bank: 'Bancario', School: 'Scolastico', Optional: 'Facoltativo', Observance: 'Ricorrenza' }
};

/* Major cities per country (name + coordinates), used to populate the city
   dropdown so weather / sun-times can be fetched for a specific city instead
   of only the country's capital. Countries not listed here fall back to the
   capital city, resolved live from the REST Countries API. */
const CITIES_BY_COUNTRY = {
  US: [{ name: 'New York', lat: 40.7128, lon: -74.006 }, { name: 'Los Angeles', lat: 34.0522, lon: -118.2437 }, { name: 'Chicago', lat: 41.8781, lon: -87.6298 }, { name: 'Miami', lat: 25.7617, lon: -80.1918 }, { name: 'San Francisco', lat: 37.7749, lon: -122.4194 }],
  GB: [{ name: 'London', lat: 51.5074, lon: -0.1278 }, { name: 'Manchester', lat: 53.4808, lon: -2.2426 }, { name: 'Edinburgh', lat: 55.9533, lon: -3.1883 }, { name: 'Birmingham', lat: 52.4862, lon: -1.8904 }, { name: 'Liverpool', lat: 53.4084, lon: -2.9916 }],
  DE: [{ name: 'Berlin', lat: 52.52, lon: 13.405 }, { name: 'Munich', lat: 48.1351, lon: 11.582 }, { name: 'Frankfurt', lat: 50.1109, lon: 8.6821 }, { name: 'Hamburg', lat: 53.5511, lon: 9.9937 }, { name: 'Cologne', lat: 50.9375, lon: 6.9603 }],
  FR: [{ name: 'Paris', lat: 48.8566, lon: 2.3522 }, { name: 'Lyon', lat: 45.764, lon: 4.8357 }, { name: 'Marseille', lat: 43.2965, lon: 5.3698 }, { name: 'Nice', lat: 43.7102, lon: 7.262 }, { name: 'Bordeaux', lat: 44.8378, lon: -0.5792 }],
  IT: [{ name: 'Rome', lat: 41.9028, lon: 12.4964 }, { name: 'Milan', lat: 45.4642, lon: 9.19 }, { name: 'Florence', lat: 43.7696, lon: 11.2558 }, { name: 'Venice', lat: 45.4408, lon: 12.3155 }, { name: 'Naples', lat: 40.8518, lon: 14.2681 }],
  ES: [{ name: 'Madrid', lat: 40.4168, lon: -3.7038 }, { name: 'Barcelona', lat: 41.3851, lon: 2.1734 }, { name: 'Seville', lat: 37.3891, lon: -5.9845 }, { name: 'Valencia', lat: 39.4699, lon: -0.3763 }, { name: 'Bilbao', lat: 43.263, lon: -2.935 }],
  NL: [{ name: 'Amsterdam', lat: 52.3676, lon: 4.9041 }, { name: 'Rotterdam', lat: 51.9244, lon: 4.4777 }, { name: 'The Hague', lat: 52.0705, lon: 4.3007 }, { name: 'Utrecht', lat: 52.0907, lon: 5.1214 }],
  PT: [{ name: 'Lisbon', lat: 38.7223, lon: -9.1393 }, { name: 'Porto', lat: 41.1579, lon: -8.6291 }, { name: 'Faro', lat: 37.0194, lon: -7.9322 }],
  AT: [{ name: 'Vienna', lat: 48.2082, lon: 16.3738 }, { name: 'Salzburg', lat: 47.8095, lon: 13.055 }, { name: 'Innsbruck', lat: 47.2692, lon: 11.4041 }],
  CH: [{ name: 'Zurich', lat: 47.3769, lon: 8.5417 }, { name: 'Geneva', lat: 46.2044, lon: 6.1432 }, { name: 'Bern', lat: 46.948, lon: 7.4474 }],
  BE: [{ name: 'Brussels', lat: 50.8503, lon: 4.3517 }, { name: 'Antwerp', lat: 51.2194, lon: 4.4025 }, { name: 'Bruges', lat: 51.2093, lon: 3.2247 }],
  SE: [{ name: 'Stockholm', lat: 59.3293, lon: 18.0686 }, { name: 'Gothenburg', lat: 57.7089, lon: 11.9746 }, { name: 'Malmo', lat: 55.6059, lon: 13.0007 }],
  NO: [{ name: 'Oslo', lat: 59.9139, lon: 10.7522 }, { name: 'Bergen', lat: 60.3913, lon: 5.3221 }],
  DK: [{ name: 'Copenhagen', lat: 55.6761, lon: 12.5683 }, { name: 'Aarhus', lat: 56.1629, lon: 10.2039 }],
  PL: [{ name: 'Warsaw', lat: 52.2297, lon: 21.0122 }, { name: 'Krakow', lat: 50.0647, lon: 19.945 }, { name: 'Gdansk', lat: 54.352, lon: 18.6466 }],
  CZ: [{ name: 'Prague', lat: 50.0755, lon: 14.4378 }, { name: 'Brno', lat: 49.1951, lon: 16.6068 }],
  GR: [{ name: 'Athens', lat: 37.9838, lon: 23.7275 }, { name: 'Thessaloniki', lat: 40.6401, lon: 22.9444 }],
  JP: [{ name: 'Tokyo', lat: 35.6762, lon: 139.6503 }, { name: 'Osaka', lat: 34.6937, lon: 135.5023 }, { name: 'Kyoto', lat: 35.0116, lon: 135.7681 }],
  AU: [{ name: 'Sydney', lat: -33.8688, lon: 151.2093 }, { name: 'Melbourne', lat: -37.8136, lon: 144.9631 }, { name: 'Brisbane', lat: -27.4698, lon: 153.0251 }],
  CA: [{ name: 'Toronto', lat: 43.6532, lon: -79.3832 }, { name: 'Vancouver', lat: 49.2827, lon: -123.1207 }, { name: 'Montreal', lat: 45.5017, lon: -73.5673 }],
  BR: [{ name: 'São Paulo', lat: -23.5505, lon: -46.6333 }, { name: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729 }],
  MX: [{ name: 'Mexico City', lat: 19.4326, lon: -99.1332 }, { name: 'Cancun', lat: 21.1619, lon: -86.8515 }],
  EG: [{ name: 'Cairo', lat: 30.0444, lon: 31.2357 }, { name: 'Alexandria', lat: 31.2001, lon: 29.9187 }, { name: 'Giza', lat: 30.0131, lon: 31.2089 }, { name: 'Luxor', lat: 25.6872, lon: 32.6396 }, { name: 'Aswan', lat: 24.0889, lon: 32.8998 }, { name: 'Hurghada', lat: 27.2579, lon: 33.8116 }, { name: 'Sharm El Sheikh', lat: 27.9158, lon: 34.3299 }],
  SA: [{ name: 'Riyadh', lat: 24.7136, lon: 46.6753 }, { name: 'Jeddah', lat: 21.4858, lon: 39.1925 }, { name: 'Mecca', lat: 21.3891, lon: 39.8579 }, { name: 'Medina', lat: 24.5247, lon: 39.5692 }, { name: 'Dammam', lat: 26.4207, lon: 50.0888 }],
  AE: [{ name: 'Dubai', lat: 25.2048, lon: 55.2708 }, { name: 'Abu Dhabi', lat: 24.4539, lon: 54.3773 }, { name: 'Sharjah', lat: 25.3463, lon: 55.4209 }],
  QA: [{ name: 'Doha', lat: 25.2854, lon: 51.531 }],
  KW: [{ name: 'Kuwait City', lat: 29.3759, lon: 47.9774 }],
  BH: [{ name: 'Manama', lat: 26.2285, lon: 50.586 }],
  OM: [{ name: 'Muscat', lat: 23.588, lon: 58.3829 }],
  JO: [{ name: 'Amman', lat: 31.9454, lon: 35.9284 }],
  LB: [{ name: 'Beirut', lat: 33.8938, lon: 35.5018 }],
  MA: [{ name: 'Rabat', lat: 34.0209, lon: -6.8417 }, { name: 'Casablanca', lat: 33.5731, lon: -7.5898 }, { name: 'Marrakesh', lat: 31.6295, lon: -7.9811 }],
  TN: [{ name: 'Tunis', lat: 36.8065, lon: 10.1815 }],
  DZ: [{ name: 'Algiers', lat: 36.7538, lon: 3.0588 }],
  IE: [{ name: 'Dublin', lat: 53.3498, lon: -6.2603 }, { name: 'Cork', lat: 51.8985, lon: -8.4756 }],
  FI: [{ name: 'Helsinki', lat: 60.1699, lon: 24.9384 }],
  IN: [{ name: 'New Delhi', lat: 28.6139, lon: 77.209 }, { name: 'Mumbai', lat: 19.076, lon: 72.8777 }, { name: 'Bengaluru', lat: 12.9716, lon: 77.5946 }],
  CN: [{ name: 'Beijing', lat: 39.9042, lon: 116.4074 }, { name: 'Shanghai', lat: 31.2304, lon: 121.4737 }],
  TR: [{ name: 'Istanbul', lat: 41.0082, lon: 28.9784 }, { name: 'Ankara', lat: 39.9334, lon: 32.8597 }],
  KR: [{ name: 'Seoul', lat: 37.5665, lon: 126.978 }],
  SG: [{ name: 'Singapore', lat: 1.3521, lon: 103.8198 }],
  TH: [{ name: 'Bangkok', lat: 13.7563, lon: 100.5018 }],
  ZA: [{ name: 'Cape Town', lat: -33.9249, lon: 18.4241 }, { name: 'Johannesburg', lat: -26.2041, lon: 28.0473 }]
};

/* Featured destinations shown on the dashboard, matching the original app. */
const FEATURED_DESTINATIONS = [
  { name: 'Paris', country: 'France', code: 'FR', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop' },
  { name: 'Tokyo', country: 'Japan', code: 'JP', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop' },
  { name: 'New York', country: 'USA', code: 'US', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop' },
  { name: 'Rome', country: 'Italy', code: 'IT', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=300&fit=crop' }
];

/* Cities used for the dashboard "world weather" preview strip. */
const WEATHER_PREVIEW_CITIES = [
  { name: 'New York', lat: 40.7128, lon: -74.006 },
  { name: 'London', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', lat: 48.8566, lon: 2.3522 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 }
];

class StorageService {
  constructor(key = 'wanderlust_plans') {
    this.key = key;
  }

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.key)) || [];
    } catch (_) {
      return [];
    }
  }

  save(plan) {
    const plans = this.getAll();
    const exists = plans.some((item) => item.id === plan.id);
    if (!exists) {
      plans.push({ ...plan, savedAt: new Date().toISOString() });
      localStorage.setItem(this.key, JSON.stringify(plans));
    }
    return !exists;
  }

  remove(id) {
    const plans = this.getAll().filter((item) => item.id !== id);
    localStorage.setItem(this.key, JSON.stringify(plans));
  }

  clear() {
    localStorage.removeItem(this.key);
  }

  has(id) {
    return this.getAll().some((item) => item.id === id);
  }
}

class ApiService {
  constructor() {
    this.countryApi = 'https://restcountries.com/v3.1';
    this.nagerApi = 'https://date.nager.at/api/v3';
    this.holidayApi = 'https://date.nager.at/api/v3/PublicHolidays';
    this.geoApi = 'https://geocoding-api.open-meteo.com/v1/search';
    this.weatherApi = 'https://api.open-meteo.com/v1/forecast';
    this.currencyApi = 'https://open.er-api.com/v6/latest';
    this.sunApi = 'https://api.sunrise-sunset.org/json';
    this.capitalCache = {};
  }

  async getCountries() {
    try {
      const res = await fetch(`${this.countryApi}/all?fields=name,cca2,capital,flags,region,subregion,population,area,currencies,languages,car,idd,continents,borders,maps,startOfWeek,latlng,timezones`);
      if (!res.ok) throw new Error('Could not load countries');
      const countries = await res.json();
      return countries
        .filter((country) => country.cca2 && country.name?.common)
        .sort((a, b) => a.name.common.localeCompare(b.name.common));
    } catch (error) {
      console.warn('Using built-in countries list because live countries API failed:', error);
      return ALL_COUNTRIES;
    }
  }

  async getCountry(code) {
    const res = await fetch(`${this.countryApi}/alpha/${code}`);
    if (!res.ok) throw new Error('Country not found');
    const [country] = await res.json();
    return country;
  }

  async getHolidays(year, countryCode) {
    const res = await fetch(`${this.holidayApi}/${year}/${countryCode}`);
    if (!res.ok) throw new Error('No holidays found for this country/year');
    return res.json();
  }

  async geocodeCity(city, countryCode = '') {
    const params = new URLSearchParams({ name: city, count: '1', language: 'en', format: 'json' });
    if (countryCode) params.set('countryCode', countryCode);
    const res = await fetch(`${this.geoApi}?${params}`);
    if (!res.ok) throw new Error('City location not found');
    const data = await res.json();
    if (!data.results?.length) throw new Error('City location not found');
    return data.results[0];
  }

  async getWeather(city, countryCode) {
    const location = await this.geocodeCity(city, countryCode);
    const params = new URLSearchParams({
      latitude: location.latitude,
      longitude: location.longitude,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index,precipitation',
      hourly: 'temperature_2m,weather_code,precipitation_probability',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_sum,precipitation_probability_max,uv_index_max,wind_speed_10m_max,wind_direction_10m_dominant,sunrise,sunset',
      timezone: 'auto',
      forecast_days: '7'
    });
    const res = await fetch(`${this.weatherApi}?${params}`);
    if (!res.ok) throw new Error('Weather forecast not available');
    const weather = await res.json();
    return { location, weather };
  }

  async getCurrencyRates(base = 'USD') {
    const res = await fetch(`${this.currencyApi}/${base}`);
    if (!res.ok) throw new Error('Currency rates not available');
    return res.json();
  }

  async getWeatherByCoords(lat, lon) {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index,precipitation',
      hourly: 'temperature_2m,weather_code,precipitation_probability',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_sum,precipitation_probability_max,uv_index_max,wind_speed_10m_max,wind_direction_10m_dominant,sunrise,sunset',
      timezone: 'auto',
      forecast_days: '7'
    });
    const res = await fetch(`${this.weatherApi}?${params}`);
    if (!res.ok) throw new Error('Weather forecast not available');
    return res.json();
  }

  async getCapitalCoords(countryCode) {
    if (this.capitalCache[countryCode]) return this.capitalCache[countryCode];
    const country = await this.getCountry(countryCode);
    const [lat, lon] = country?.capitalInfo?.latlng || [];
    const name = country?.capital?.[0] || country?.name?.common || 'Capital';
    if (lat == null || lon == null) return null;
    const result = { name, lat, lon };
    this.capitalCache[countryCode] = result;
    return result;
  }

  async getSunTimes(lat, lon, date) {
    const params = new URLSearchParams({ lat, lng: lon, date, formatted: '0' });
    const res = await fetch(`${this.sunApi}?${params}`);
    if (!res.ok) throw new Error('Sun times not available');
    const data = await res.json();
    if (data.status !== 'OK' || !data.results) throw new Error('Sun times not available');
    return data.results;
  }

  async getLongWeekends(countryCode, year) {
    const res = await fetch(`${this.nagerApi}/LongWeekend/${year}/${countryCode}`);
    if (!res.ok) throw new Error('Long weekends not available');
    return res.json();
  }
}

class WanderlustApp {
  constructor() {
    this.api = new ApiService();
    this.storage = new StorageService();
    this.countries = [];
    this.currentCountry = null;
    this.state = {
      view: 'dashboard',
      countryCode: 'EG',
      countryName: 'Egypt',
      city: 'Cairo',
      cityLat: 30.0444,
      cityLon: 31.2357,
      year: String(new Date().getFullYear()),
      filter: 'all',
      rates: null,
      ratesBase: 'USD'
    };

    this.viewMeta = {
      dashboard: ['Dashboard', 'Welcome back! Ready to plan your next adventure?'],
      holidays: ['Holidays', 'Browse public holidays and choose your best travel dates.'],
      events: ['Events', 'Discover events in your selected city.'],
      weather: ['Weather', 'Check a detailed 7-day forecast for your destination.'],
      'long-weekends': ['Long Weekends', 'Find smart mini-trip opportunities around holidays.'],
      currency: ['Currency Converter', 'Convert live exchange rates for your travel budget.'],
      'sun-times': ['Sun Times', 'Plan your activities around sunrise, sunset, and golden hour.'],
      'my-plans': ['My Plans', 'Your saved holidays, events, and trip ideas.']
    };
  }

  init() {
    this.cacheDom();
    this.bindEvents();
    this.updateClock();
    setInterval(() => this.updateClock(), 1000);
    this.loadInitialData();
    this.routeFromUrl();
    this.updatePlanBadges();
    this.syncSavedButtons();
  }

  cacheDom() {
    this.$ = (selector) => document.querySelector(selector);
    this.$$ = (selector) => [...document.querySelectorAll(selector)];
    this.countrySelect = this.$('#global-country');
    this.citySelect = this.$('#global-city');
    this.yearSelect = this.$('#global-year');
  }

  bindEvents() {
    this.$$('.nav-item').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.navigate(link.dataset.view);
      });
    });

    this.$('#mobile-menu-btn')?.addEventListener('click', () => this.toggleSidebar(true));
    this.$('#sidebar-overlay')?.addEventListener('click', () => this.toggleSidebar(false));

    this.$('#global-search-btn')?.addEventListener('click', () => this.applyDashboardSelection());
    this.countrySelect?.addEventListener('change', () => this.onCountryChanged());
    this.citySelect?.addEventListener('change', () => {
      this.state.city = this.citySelect.value;
      const option = this.citySelect.selectedOptions?.[0];
      this.state.cityLat = option?.dataset.lat ? parseFloat(option.dataset.lat) : null;
      this.state.cityLon = option?.dataset.lon ? parseFloat(option.dataset.lon) : null;
      this.applyDashboardSelection();
    });
    this.yearSelect?.addEventListener('change', () => (this.state.year = this.yearSelect.value));
    this.$('#clear-selection-btn')?.addEventListener('click', () => this.resetSelection());

    this.$('#convert-btn')?.addEventListener('click', () => this.convertCurrency());
    this.$('#swap-currencies-btn')?.addEventListener('click', () => this.swapCurrencies());
    this.$('#currency-amount')?.addEventListener('input', () => this.convertCurrency(false));
    this.$('#currency-from')?.addEventListener('change', () => this.convertCurrency(false));
    this.$('#currency-to')?.addEventListener('change', () => this.convertCurrency(false));

    this.$('#clear-all-plans-btn')?.addEventListener('click', () => this.clearPlans());
    this.$('#start-exploring-btn')?.addEventListener('click', () => this.navigate('holidays'));
    this.$('#export-plans-btn')?.addEventListener('click', () => this.exportPlans());
    this.$$('.plan-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.filter = btn.dataset.filter;
        this.renderPlans();
      });
    });

    this.$('#modal-close-btn')?.addEventListener('click', () => this.closeModal());
    this.$('#modal-overlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') this.closeModal();
    });

    document.addEventListener('click', (e) => {
      const neighborTag = e.target.closest('.border-tag');
      if (neighborTag?.dataset.code) this.loadBorderCountry(neighborTag.dataset.code);

      const currencyCard = e.target.closest('.popular-currency-card');
      if (currencyCard?.dataset.currency) this.quickConvert(currencyCard.dataset.currency);

      const destinationCard = e.target.closest('.destination-card');
      if (destinationCard?.dataset.code) this.searchDestination(destinationCard.dataset.code, destinationCard.dataset.city);
    });

    window.addEventListener('popstate', () => this.routeFromUrl(false));
    document.addEventListener('click', (e) => this.handleSaveClick(e));
  }

  async loadInitialData() {
    this.showLoading('Loading countries...');
    try {
      this.populateYears();
      this.countries = await this.api.getCountries();
      this.populateCountries();
      await this.onCountryChanged(false);
      this.applyDashboardSelection(false);
      this.renderFeaturedDestinations();
      this.renderWeatherPreview();
    } catch (error) {
      this.toast(error.message || 'Could not load live data. Static content still works.', 'error');
    } finally {
      this.hideLoading();
    }
  }

  populateYears() {
    const current = new Date().getFullYear();
    this.yearSelect.innerHTML = '';
    for (let y = current; y <= current + 3; y += 1) {
      this.yearSelect.insertAdjacentHTML('beforeend', `<option value="${y}">${y}</option>`);
    }
    this.state.year = String(current);
    this.yearSelect.value = this.state.year;
  }

  populateCountries() {
    this.countrySelect.innerHTML = '<option value="">Select Country</option>';

    this.countries.forEach((country) => {
      const code = country.cca2.toLowerCase();
      this.countrySelect.insertAdjacentHTML(
        'beforeend',
        `<option value="${country.cca2}" data-flag="https://flagcdn.com/w40/${code}.png">${this.flagEmoji(country.cca2)} ${country.name.common}</option>`
      );
    });

    this.countrySelect.value = this.state.countryCode || 'EG';
    this.$('#stat-countries').textContent = `${this.countries.length}+`;
    this.createCountryDropdownWithSearch();
  }

  flagEmoji(countryCode) {
    return countryCode
      .toUpperCase()
      .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt()));
  }

  getNativeCountryName(country = this.currentCountry) {
    const nativeNames = country?.name?.nativeName;
    if (!nativeNames) return country?.name?.common || '';

    const firstNative = Object.values(nativeNames)[0];
    return firstNative?.common || firstNative?.official || country?.name?.common || '';
  }

  getCountryDisplayName(country = this.currentCountry) {
    const englishName = country?.name?.common || this.state.countryName || '';
    const nativeName = this.getNativeCountryName(country);

    if (!nativeName || nativeName.toLowerCase() === englishName.toLowerCase()) {
      return englishName;
    }

    return `${nativeName} (${englishName})`;
  }

  getCountryLocale() {
    const countryCode = this.state.countryCode || 'US';
    if (COUNTRY_LOCALE_OVERRIDES[countryCode]) return COUNTRY_LOCALE_OVERRIDES[countryCode];

    const languageCode = Object.keys(this.currentCountry?.languages || {})[0] || 'en';
    return `${languageCode}-${countryCode}`;
  }

  normalizeHolidayName(value = '') {
    return String(value)
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/[^a-z0-9\s'-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  getHolidayLocalTitle(holiday) {
    const countryCode = this.state.countryCode || 'US';
    const countryMap = HOLIDAY_LOCAL_NAMES[countryCode] || {};
    const candidates = [holiday.localName, holiday.name, holiday.launchYear, holiday.counties?.join(' ')].filter(Boolean);

    for (const candidate of candidates) {
      const normalized = this.normalizeHolidayName(candidate);
      if (countryMap[normalized]) return countryMap[normalized];
      const partialKey = Object.keys(countryMap).find((key) => normalized.includes(key) || key.includes(normalized));
      if (partialKey) return countryMap[partialKey];
    }

    // If API already gives a real local name, use it. Otherwise fall back to English.
    if (holiday.localName && holiday.localName !== holiday.name) return holiday.localName;
    return holiday.localName || holiday.name || 'Holiday';
  }

  getHolidayEnglishSubtitle(holiday) {
    const localTitle = this.getHolidayLocalTitle(holiday);
    if (!holiday.name || holiday.name === localTitle) return 'Official holiday';
    return holiday.name;
  }

  getHolidayTypeLabel(type = 'Public') {
    const language = this.getCountryLocale().split('-')[0];
    return HOLIDAY_TYPE_LOCAL_NAMES[language]?.[type] || type;
  }

  createCountryDropdownWithSearch() {
    const oldWrapper = document.querySelector('.country-custom-wrapper');
    if (oldWrapper) oldWrapper.remove();

    this.countrySelect.style.display = 'none';

    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper country-custom-wrapper';

    wrapper.innerHTML = `
      <div class="custom-select-trigger" id="country-custom-trigger">
        <span class="flag"></span>
        <span class="selected-text placeholder">Select Country</span>
        <span class="arrow"><i class="fa-solid fa-chevron-down"></i></span>
      </div>

      <div class="custom-select-dropdown" id="country-custom-dropdown">
        <div class="custom-select-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="country-search-input" placeholder="Search countries..." autocomplete="off">
        </div>
        <div class="custom-select-options" id="country-custom-options"></div>
      </div>
    `;

    this.countrySelect.parentElement.appendChild(wrapper);

    const trigger = wrapper.querySelector('#country-custom-trigger');
    const dropdown = wrapper.querySelector('#country-custom-dropdown');
    const searchInput = wrapper.querySelector('#country-search-input');
    const optionsBox = wrapper.querySelector('#country-custom-options');

    const renderOptions = (searchText = '') => {
      const query = searchText.trim().toLowerCase();
      const filteredCountries = this.countries.filter((country) => {
        const name = country.name.common.toLowerCase();
        const nativeName = this.getNativeCountryName(country).toLowerCase();
        const code = country.cca2.toLowerCase();
        return name.includes(query) || nativeName.includes(query) || code.includes(query);
      });

      if (!filteredCountries.length) {
        optionsBox.innerHTML = `
          <div class="custom-select-option no-results">
            No countries found
          </div>
        `;
        return;
      }

      optionsBox.innerHTML = filteredCountries.map((country) => {
        const code = country.cca2.toLowerCase();
        const selected = country.cca2 === this.countrySelect.value ? 'selected' : '';
        return `
          <div class="custom-select-option ${selected}" data-code="${country.cca2}">
            <img class="flag-img" src="https://flagcdn.com/w40/${code}.png" alt="${country.name.common}">
            <span class="country-name">${this.getCountryDisplayName(country)}</span>
            <span class="country-code">${country.cca2}</span>
          </div>
        `;
      }).join('');
    };

    const openDropdown = () => {
      trigger.classList.add('open');
      dropdown.classList.add('open');
      renderOptions(searchInput.value);
      setTimeout(() => searchInput.focus(), 50);
    };

    const closeDropdown = () => {
      trigger.classList.remove('open');
      dropdown.classList.remove('open');
      searchInput.value = '';
      renderOptions();
    };

    trigger.addEventListener('click', () => {
      if (dropdown.classList.contains('open')) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    searchInput.addEventListener('input', () => renderOptions(searchInput.value));

    optionsBox.addEventListener('click', (e) => {
      const option = e.target.closest('.custom-select-option');
      if (!option || option.classList.contains('no-results')) return;

      this.countrySelect.value = option.dataset.code;
      this.updateCountryDropdownText();
      closeDropdown();
      this.onCountryChanged();
    });

    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) closeDropdown();
    });

    renderOptions();
    this.updateCountryDropdownText();
  }

  updateCountryDropdownText() {
    const country = this.countries.find((item) => item.cca2 === this.countrySelect.value);
    const trigger = document.querySelector('#country-custom-trigger');
    if (!country || !trigger) return;

    const code = country.cca2.toLowerCase();
    const flagBox = trigger.querySelector('.flag');
    const textBox = trigger.querySelector('.selected-text');

    flagBox.innerHTML = `<img class="flag-img" src="https://flagcdn.com/w40/${code}.png" alt="${country.name.common}">`;
    textBox.textContent = this.getCountryDisplayName(country);
    textBox.classList.remove('placeholder');

    document.querySelectorAll('.custom-select-option').forEach((option) => {
      option.classList.toggle('selected', option.dataset.code === country.cca2);
    });
  }

  async onCountryChanged(update = true) {
    const code = this.countrySelect.value || 'EG';
    const country = this.countries.find((item) => item.cca2 === code) || null;
    this.currentCountry = country;
    this.state.countryCode = code;
    this.state.countryName = country?.name?.common || 'Egypt';

    await this.populateCityOptions(code, country);
    this.updateCountryDropdownText();

    if (update) this.applyDashboardSelection();
  }

  async populateCityOptions(code, country) {
    const cities = CITIES_BY_COUNTRY[code];

    if (cities && cities.length) {
      this.citySelect.innerHTML = cities
        .map((c) => `<option value="${c.name}" data-lat="${c.lat}" data-lon="${c.lon}">${c.name}</option>`)
        .join('');
      this.state.city = cities[0].name;
      this.state.cityLat = cities[0].lat;
      this.state.cityLon = cities[0].lon;
      this.citySelect.value = this.state.city;
      return;
    }

    // No curated city list for this country: fall back to its capital and
    // resolve its coordinates live so weather / sun-times still work.
    const capitalName = country?.capital?.[0] || country?.name?.common || 'Capital';
    this.citySelect.innerHTML = `<option value="${capitalName}">${capitalName} (Capital)</option>`;
    this.state.city = capitalName;
    this.state.cityLat = null;
    this.state.cityLon = null;
    this.citySelect.value = capitalName;

    try {
      const capital = await this.api.getCapitalCoords(code);
      if (capital) {
        this.state.cityLat = capital.lat;
        this.state.cityLon = capital.lon;
        const option = this.citySelect.querySelector('option');
        if (option) {
          option.dataset.lat = capital.lat;
          option.dataset.lon = capital.lon;
        }
      }
    } catch (error) {
      console.warn('Could not resolve capital coordinates:', error);
    }
  }

  async applyDashboardSelection(showToast = true) {
    this.state.countryCode = this.countrySelect.value || 'EG';
    this.state.city = this.citySelect.value || 'Cairo';
    const selectedOption = this.citySelect.selectedOptions?.[0];
    if (selectedOption?.dataset.lat && selectedOption?.dataset.lon) {
      this.state.cityLat = parseFloat(selectedOption.dataset.lat);
      this.state.cityLon = parseFloat(selectedOption.dataset.lon);
    }
    this.state.year = this.yearSelect.value || String(new Date().getFullYear());
    this.currentCountry = this.countries.find((item) => item.cca2 === this.state.countryCode) || this.currentCountry;
    this.state.countryName = this.currentCountry?.name?.common || this.state.countryName;

    this.updateSelectedDestination();
    this.renderCountryInfo(this.currentCountry);
    this.updateHeaderBadges();
    this.renderUpcomingHolidays();
    this.loadViewData(this.state.view);
    if (showToast) this.toast(`Destination set to ${this.state.city}, ${this.state.countryName}`, 'success');
  }

  updateSelectedDestination() {
    const code = this.state.countryCode.toLowerCase();
    this.$('#selected-country-flag').src = `https://flagcdn.com/w80/${code}.png`;
    this.$('#selected-country-flag').alt = this.state.countryName;
    this.$('#selected-country-name').textContent = this.getCountryDisplayName(this.currentCountry);
    this.$('#selected-city-name').textContent = `• ${this.state.city}`;
  }

  renderCountryInfo(country) {
    if (!country) return;
    const currencies = country.currencies ? Object.entries(country.currencies).map(([code, cur]) => `${cur.name} (${code}${cur.symbol ? ` ${cur.symbol}` : ''})`) : ['N/A'];
    const languages = country.languages ? Object.values(country.languages) : ['N/A'];
    const calling = `${country.idd?.root || ''}${country.idd?.suffixes?.[0] || ''}` || 'N/A';
    const borders = country.borders?.length ? country.borders : ['No land borders'];
    const flag = country.flags?.png || `https://flagcdn.com/w160/${country.cca2.toLowerCase()}.png`;

    this.$('#dashboard-country-info').innerHTML = `
      <div class="dashboard-country-header">
        <img src="${flag}" alt="${country.name.common}" class="dashboard-country-flag">
        <div class="dashboard-country-title">
          <h3>${country.name.common}</h3>
          <p class="official-name">${country.name.official || country.name.common}</p>
          <span class="region"><i class="fa-solid fa-location-dot"></i> ${country.region || 'N/A'} ${country.subregion ? `• ${country.subregion}` : ''}</span>
        </div>
      </div>
      <div class="dashboard-local-time">
        <div class="local-time-display">
          <i class="fa-solid fa-clock"></i>
          <span class="local-time-value" id="country-local-time">${this.getCountryTime(country)}</span>
          <span class="local-time-zone">${country.timezones?.[0] || 'Local time'}</span>
        </div>
      </div>
      <div class="dashboard-country-grid">
        ${this.detail('building-columns', 'Capital', country.capital?.[0] || 'N/A')}
        ${this.detail('users', 'Population', this.number(country.population))}
        ${this.detail('ruler-combined', 'Area', `${this.number(country.area)} km²`)}
        ${this.detail('globe', 'Continent', country.continents?.[0] || country.region || 'N/A')}
        ${this.detail('phone', 'Calling Code', calling)}
        ${this.detail('car', 'Driving Side', this.capitalize(country.car?.side || 'N/A'))}
        ${this.detail('calendar-week', 'Week Starts', this.capitalize(country.startOfWeek || 'N/A'))}
      </div>
      <div class="dashboard-country-extras">
        ${this.extra('coins', 'Currency', currencies)}
        ${this.extra('language', 'Languages', languages)}
        ${this.extra('map-location-dot', 'Neighbors', borders, 'border-tag')}
      </div>
      <div class="dashboard-country-actions">
        <a href="${country.maps?.googleMaps || `https://www.google.com/maps/place/${encodeURIComponent(country.name.common)}`}" target="_blank" class="btn-map-link">
          <i class="fa-solid fa-map"></i> View on Google Maps
        </a>
      </div>`;
  }

  detail(icon, label, value) {
    return `<div class="dashboard-country-detail"><i class="fa-solid fa-${icon}"></i><span class="label">${label}</span><span class="value">${value}</span></div>`;
  }

  extra(icon, title, values, cls = '') {
    return `<div class="dashboard-country-extra"><h4><i class="fa-solid fa-${icon}"></i> ${title}</h4><div class="extra-tags">${values.map((v) => `<span class="extra-tag ${cls}"${cls === 'border-tag' ? ` data-code="${v}"` : ''}>${v}</span>`).join('')}</div></div>`;
  }

  renderFeaturedDestinations() {
    const container = this.$('#featured-destinations');
    if (!container) return;
    container.innerHTML = FEATURED_DESTINATIONS.map((d) => `
      <div class="destination-card" data-code="${d.code}" data-city="${d.name}">
        <img src="${d.image}" alt="${d.name}" loading="lazy" class="destination-image-placeholder">
        <div class="destination-overlay">
          <h4>${d.name}</h4>
          <p>${d.country}</p>
        </div>
      </div>
    `).join('');
  }

  searchDestination(code, cityName) {
    const country = this.countries.find((item) => item.cca2 === code);
    if (!country) return;

    this.countrySelect.value = code;
    this.currentCountry = country;
    this.state.countryCode = code;
    this.state.countryName = country.name.common;

    const cities = CITIES_BY_COUNTRY[code] || [];
    const match = cities.find((c) => c.name === cityName);
    this.citySelect.innerHTML = (cities.length ? cities : [{ name: cityName, lat: match?.lat, lon: match?.lon }])
      .map((c) => `<option value="${c.name}" data-lat="${c.lat || ''}" data-lon="${c.lon || ''}">${c.name}</option>`)
      .join('');
    this.citySelect.value = cityName;
    this.state.city = cityName;
    this.state.cityLat = match?.lat ?? null;
    this.state.cityLon = match?.lon ?? null;

    this.updateCountryDropdownText();
    this.applyDashboardSelection();
    this.toast(`Selected: ${country.name.common}${cityName ? ` - ${cityName}` : ''}`, 'success');
  }

  async renderUpcomingHolidays() {
    const container = this.$('#upcoming-holidays');
    if (!container) return;
    try {
      const holidays = await this.api.getHolidays(this.state.year, this.state.countryCode);
      this.$('#stat-holidays') && (this.$('#stat-holidays').textContent = holidays.length);

      const today = new Date();
      const upcoming = holidays.filter((h) => new Date(h.date) >= today).slice(0, 5);
      if (!upcoming.length) {
        container.innerHTML = `<p class="text-center" style="padding: 20px; color: var(--slate-500);">No upcoming holidays</p>`;
        return;
      }

      container.innerHTML = upcoming.map((h) => {
        const date = new Date(`${h.date}T00:00:00`);
        const localTitle = this.getHolidayLocalTitle(h);
        const plan = encodeURIComponent(JSON.stringify({
          id: `holiday-${this.state.countryCode}-${h.date}-${this.slug(localTitle)}`,
          type: 'holiday',
          title: localTitle,
          subtitle: this.getHolidayEnglishSubtitle(h),
          date: h.date,
          location: this.getCountryDisplayName(this.currentCountry),
          country: this.state.countryName,
          city: this.state.city
        }));
        return `<div class="upcoming-item save-plan-btn" data-plan="${plan}">
          <div class="upcoming-date">
            <span class="day">${date.getDate()}</span>
            <span class="month">${date.toLocaleString('en-US', { month: 'short' })}</span>
          </div>
          <div class="upcoming-info"><h4>${localTitle}</h4><p>${h.name}</p></div>
          <div class="upcoming-action"><i class="fa-regular fa-heart"></i></div>
        </div>`;
      }).join('');
      this.syncSavedButtons();
    } catch (error) {
      container.innerHTML = `<p class="text-center" style="padding: 20px; color: var(--slate-500);">Failed to load holidays</p>`;
    }
  }

  async renderWeatherPreview() {
    const container = this.$('#weather-preview');
    if (!container) return;

    container.innerHTML = WEATHER_PREVIEW_CITIES.map((c) => `
      <div class="weather-preview-card">
        <div class="city">${c.name}</div>
        <div class="weather-icon"><i class="fa-solid fa-spinner fa-spin"></i></div>
        <div class="temp">--°</div>
        <div class="condition">Loading...</div>
      </div>
    `).join('');

    const cards = container.querySelectorAll('.weather-preview-card');
    await Promise.all(WEATHER_PREVIEW_CITIES.map(async (c, i) => {
      try {
        const data = await this.api.getWeatherByCoords(c.lat, c.lon);
        const code = data.daily.weather_code[0];
        const temp = Math.round(data.daily.temperature_2m_max[0]);
        const card = cards[i];
        card.querySelector('.weather-icon').innerHTML = `<i class="fa-solid ${this.weatherIcon(code)}"></i>`;
        card.querySelector('.temp').textContent = `${temp}°C`;
        card.querySelector('.condition').textContent = this.weatherText(code);
      } catch (error) {
        console.warn(`Failed to load weather for ${c.name}:`, error);
      }
    }));
  }

  navigate(view, push = true) {
    if (!this.viewMeta[view]) view = 'dashboard';
    this.state.view = view;
    this.$$('.view').forEach((section) => section.classList.remove('active'));
    this.$(`#${view}-view`)?.classList.add('active');
    this.$$('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.view === view));

    const [title, subtitle] = this.viewMeta[view];
    this.$('#page-title').textContent = title;
    this.$('#page-subtitle').textContent = subtitle;

    if (push) history.pushState({ view }, '', view === 'dashboard' ? '/' : `/${view}`);
    this.loadViewData(view);
    this.toggleSidebar(false);
  }

  routeFromUrl(push = false) {
    const path = location.pathname.replace(/^\//, '') || 'dashboard';
    this.navigate(this.viewMeta[path] ? path : 'dashboard', push);
  }

  async loadViewData(view) {
    if (view === 'holidays') return this.renderHolidays();
    if (view === 'weather') return this.renderWeather();
    if (view === 'events') return this.renderEvents();
    if (view === 'long-weekends') return this.renderLongWeekends();
    if (view === 'currency') return this.convertCurrency(false);
    if (view === 'sun-times') return this.renderSunTimes();
    if (view === 'my-plans') return this.renderPlans();
    return null;
  }

  updateHeaderBadges() {
    const code = this.state.countryCode.toLowerCase();
    this.$$('.current-selection-badge').forEach((badge) => {
      const flag = badge.querySelector('img');
      if (flag) {
        flag.src = `https://flagcdn.com/w40/${code}.png`;
        flag.alt = this.state.countryName;
      }
      const spans = badge.querySelectorAll('span');
      if (spans[0]) spans[0].textContent = this.getCountryDisplayName(this.currentCountry);
      badge.querySelector('.selection-city')?.replaceChildren(document.createTextNode(`• ${this.state.city}`));
      badge.querySelector('.selection-year')?.replaceChildren(document.createTextNode(this.state.year));
    });
  }

  async renderHolidays() {
    const container = this.$('#holidays-content');
    if (!container) return;
    this.showLoading('Loading holidays...');
    try {
      const holidays = await this.api.getHolidays(this.state.year, this.state.countryCode);
      this.$('#stat-holidays').textContent = holidays.length;
      container.innerHTML = holidays.map((h) => this.holidayCard(h)).join('') || this.empty('calendar-xmark', 'No holidays found', 'Try another country or year.');
      this.syncSavedButtons();
    } catch (error) {
      this.toast(error.message, 'error');
    } finally {
      this.hideLoading();
    }
  }

  holidayCard(h) {
    const date = new Date(`${h.date}T00:00:00`);
    const locale = this.getCountryLocale();
    const localTitle = this.getHolidayLocalTitle(h);
    const englishSubtitle = this.getHolidayEnglishSubtitle(h);
    const id = `holiday-${this.state.countryCode}-${h.date}-${this.slug(localTitle)}`;
    const plan = encodeURIComponent(JSON.stringify({
      id,
      type: 'holiday',
      title: localTitle,
      subtitle: englishSubtitle,
      date: h.date,
      location: this.getCountryDisplayName(this.currentCountry),
      country: this.state.countryName,
      city: this.state.city,
      localLanguage: Object.values(this.currentCountry?.languages || {})[0] || 'Local language'
    }));

    const types = (h.types?.length ? h.types : ['Public']).slice(0, 2).map((type) => `<span class="holiday-type-badge">${this.getHolidayTypeLabel(type)}</span>`).join('');

    return `<div class="holiday-card">
      <div class="holiday-card-header">
        <div class="holiday-date-box">
          <span class="day">${date.getDate()}</span>
          <span class="month">${date.toLocaleString(locale, { month: 'short' })}</span>
        </div>
        <div class="holiday-card-actions">
          <button class="holiday-action-btn save-plan-btn" data-plan="${plan}">
            <i class="fa-regular fa-heart"></i>
          </button>
        </div>
      </div>
      <h3>${localTitle}</h3>
      <p class="holiday-name">${englishSubtitle}</p>
      <div class="holiday-card-footer">
        <span class="holiday-day-badge">
          <i class="fa-regular fa-calendar"></i>
          ${date.toLocaleDateString(locale, { weekday: 'long' })}
        </span>
        <div class="holiday-types">${types}</div>
      </div>
    </div>`;
  }

  renderEvents() {
    const container = this.$('#events-content');
    if (!container) return;
    const events = this.mockEvents(this.state.city);
    this.$('#stat-events').textContent = `${events.length}+`;
    container.innerHTML = events.map((event) => this.eventCard(event)).join('');
    this.syncSavedButtons();
  }

  mockEvents(city) {
    const year = this.state.year;
    return [
      ['Music', `Jazz Night Live in ${city}`, `${year}-02-15`, '20:00', `${city} Opera House`, 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop'],
      ['Sports', `Football Match in ${city}`, `${year}-02-22`, '19:00', `${city} Stadium`, 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=200&fit=crop'],
      ['Arts', `Theatre Play in ${city}`, `${year}-03-05`, '21:00', `${city} Cultural Center`, 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400&h=200&fit=crop'],
      ['Music', `Symphony Orchestra in ${city}`, `${year}-03-12`, '19:30', `${city} Opera House`, 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=200&fit=crop']
    ].map(([category, title, date, time, venue, image]) => ({
      id: `event-${this.slug(city)}-${this.slug(title)}-${date}`,
      type: 'event', category, title, date, time, venue, image,
      location: `${venue}, ${city}`, city, country: this.state.countryName
    }));
  }

  eventCard(event) {
    const plan = encodeURIComponent(JSON.stringify(event));
    const dt = new Date(`${event.date}T${event.time}`);
    return `<div class="event-card">
      <div class="event-card-image">
        <img src="${event.image}" alt="${event.title}">
        <span class="event-card-category">${event.category}</span>
        <button class="event-card-save save-plan-btn" data-plan="${plan}"><i class="fa-regular fa-heart"></i></button>
      </div>
      <div class="event-card-body">
        <h3>${event.title}</h3>
        <div class="event-card-info">
          <div><i class="fa-regular fa-calendar"></i>${dt.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })} at ${event.time}</div>
          <div><i class="fa-solid fa-location-dot"></i>${event.location}</div>
        </div>
        <div class="event-card-footer">
          <button class="btn-event save-plan-btn" data-plan="${plan}"><i class="fa-regular fa-heart"></i> Save</button>
          <a href="#" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
        </div>
      </div>
    </div>`;
  }

  async renderWeather() {
    const container = this.$('#weather-content');
    if (!container) return;
    this.showLoading('Loading weather...');
    try {
      let weather;
      if (this.state.cityLat != null && this.state.cityLon != null) {
        weather = await this.api.getWeatherByCoords(this.state.cityLat, this.state.cityLon);
      } else {
        const result = await this.api.getWeather(this.state.city, this.state.countryCode);
        weather = result.weather;
        this.state.cityLat = result.location.latitude;
        this.state.cityLon = result.location.longitude;
      }
      container.innerHTML = this.weatherMarkup(weather);
    } catch (error) {
      this.toast(error.message, 'error');
    } finally {
      this.hideLoading();
    }
  }

  weatherMarkup(data) {
    const current = data.current;
    const daily = data.daily;
    const code = current.weather_code;
    const icon = this.weatherIcon(code);
    const cls = this.weatherClass(code);
    const today = new Date();

    const humidity = current.relative_humidity_2m ?? 'N/A';
    const windSpeed = Math.round(current.wind_speed_10m ?? daily.wind_speed_10m_max?.[0] ?? 0);
    const windDir = this.windDirectionLabel(current.wind_direction_10m ?? daily.wind_direction_10m_dominant?.[0] ?? 0);
    const uvValue = current.uv_index ?? daily.uv_index_max?.[0] ?? 0;
    const uvLevel = this.uvLevel(uvValue);
    const precipChance = Math.round(daily.precipitation_probability_max?.[0] || 0);
    const precipAmount = daily.precipitation_sum?.[0] ?? current.precipitation ?? 0;
    const sunrise = daily.sunrise?.[0];
    const sunset = daily.sunset?.[0];
    const sunProgress = this.sunProgressPercent(sunrise, sunset);

    const currentHour = today.getHours();
    const hourlyTimes = data.hourly.time.slice(currentHour, currentHour + 24);
    const hourlyTemps = data.hourly.temperature_2m.slice(currentHour, currentHour + 24);
    const hourlyCodes = data.hourly.weather_code.slice(currentHour, currentHour + 24);
    const hourlyPrecip = (data.hourly.precipitation_probability || []).slice(currentHour, currentHour + 24);

    return `<div class="weather-hero-card ${cls}">
      <div class="weather-hero-bg"></div>
      <div class="weather-hero-content">
        <div class="weather-location"><i class="fa-solid fa-location-dot"></i><span>${this.state.city}</span><span class="weather-time">${today.toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' })}</span></div>
        <div class="weather-hero-main">
          <div class="weather-hero-left"><div class="weather-hero-icon"><i class="fa-solid ${icon}"></i></div><div class="weather-hero-temp"><span class="temp-value">${Math.round(current.temperature_2m)}</span><span class="temp-unit">°C</span></div></div>
          <div class="weather-hero-right"><div class="weather-condition">${this.weatherText(code)}</div><div class="weather-feels">Feels like ${Math.round(current.apparent_temperature)}°C</div><div class="weather-high-low"><span class="high"><i class="fa-solid fa-arrow-up"></i> ${Math.round(daily.temperature_2m_max[0])}°</span><span class="low"><i class="fa-solid fa-arrow-down"></i> ${Math.round(daily.temperature_2m_min[0])}°</span></div></div>
        </div>
      </div>
    </div>
    <div class="weather-details-grid">
      <div class="weather-detail-card">
        <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
        <div class="detail-info"><span class="detail-label">Humidity</span><span class="detail-value">${humidity}%</span></div>
        <div class="detail-bar"><div class="detail-bar-fill" style="width: ${humidity}%"></div></div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
        <div class="detail-info"><span class="detail-label">Wind</span><span class="detail-value">${windSpeed} km/h</span></div>
        <div class="detail-extra">${windDir}</div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
        <div class="detail-info"><span class="detail-label">UV Index</span><span class="detail-value">${Math.round(uvValue)}</span></div>
        <div class="detail-extra uv-level ${uvLevel.cls}">${uvLevel.text}</div>
      </div>
      <div class="weather-detail-card">
        <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
        <div class="detail-info"><span class="detail-label">Precipitation</span><span class="detail-value">${precipChance}%</span></div>
        <div class="detail-extra">${precipAmount}mm expected</div>
      </div>
      <div class="weather-detail-card sunrise-sunset">
        <div class="sun-times-visual">
          <div class="sun-time sunrise"><i class="fa-solid fa-sunrise"></i><span class="sun-label">Sunrise</span><span class="sun-value">${sunrise ? this.formatClockTime(sunrise) : 'N/A'}</span></div>
          <div class="sun-arc"><div class="sun-arc-path"></div><div class="sun-position" style="--sun-progress: ${sunProgress}%"></div></div>
          <div class="sun-time sunset"><i class="fa-solid fa-sunset"></i><span class="sun-label">Sunset</span><span class="sun-value">${sunset ? this.formatClockTime(sunset) : 'N/A'}</span></div>
        </div>
      </div>
    </div>
    <div class="weather-section"><h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3><div class="hourly-scroll">
      ${hourlyTimes.map((time, i) => `<div class="hourly-item ${i === 0 ? 'now' : ''}"><span class="hourly-time">${i === 0 ? 'Now' : new Date(time).toLocaleTimeString('en', { hour: 'numeric' })}</span><div class="hourly-icon"><i class="fa-solid ${this.weatherIcon(hourlyCodes[i])}"></i></div><span class="hourly-temp">${Math.round(hourlyTemps[i])}°</span>${hourlyPrecip[i] > 0 ? `<span class="hourly-precip"><i class="fa-solid fa-droplet"></i> ${hourlyPrecip[i]}%</span>` : ''}</div>`).join('')}
    </div></div>
    <div class="weather-section"><h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3><div class="forecast-list">
      ${daily.time.map((date, i) => `<div class="forecast-day ${i === 0 ? 'today' : ''}"><div class="forecast-day-name"><span class="day-label">${i === 0 ? 'Today' : new Date(date).toLocaleDateString('en', { weekday: 'short' })}</span><span class="day-date">${new Date(date).toLocaleDateString('en', { day: 'numeric', month: 'short' })}</span></div><div class="forecast-icon"><i class="fa-solid ${this.weatherIcon(daily.weather_code[i])}"></i></div><div class="forecast-temps"><span class="temp-max">${Math.round(daily.temperature_2m_max[i])}°</span><span class="temp-min">${Math.round(daily.temperature_2m_min[i])}°</span></div><div class="forecast-precip">${daily.precipitation_probability_max[i] > 0 ? `<i class="fa-solid fa-droplet"></i><span>${Math.round(daily.precipitation_probability_max[i])}%</span>` : ''}</div></div>`).join('')}
    </div></div>`;
  }

  windDirectionLabel(deg) {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(deg / 22.5) % 16];
  }

  uvLevel(value) {
    if (value <= 2) return { text: 'Low', cls: 'low' };
    if (value <= 5) return { text: 'Moderate', cls: 'moderate' };
    if (value <= 7) return { text: 'High', cls: 'high' };
    if (value <= 10) return { text: 'Very High', cls: 'very-high' };
    return { text: 'Extreme', cls: 'extreme' };
  }

  sunProgressPercent(sunriseIso, sunsetIso) {
    if (!sunriseIso || !sunsetIso) return 50;
    const now = new Date();
    const sunrise = new Date(sunriseIso);
    const sunset = new Date(sunsetIso);
    if (now < sunrise) return 0;
    if (now > sunset) return 100;
    return Math.round(((now - sunrise) / (sunset - sunrise)) * 100);
  }

  formatClockTime(iso) {
    return new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  }

  async renderLongWeekends() {
    const container = this.$('#lw-content');
    if (!container) return;
    this.showLoading('Finding long weekends...');
    try {
      const items = await this.api.getLongWeekends(this.state.countryCode, this.state.year);
      container.innerHTML = items.length
        ? items.map((lw, index) => this.longWeekendCard(lw, index + 1)).join('')
        : this.empty('umbrella-beach', 'No Long Weekends', `No long weekends found for ${this.state.year}.`);
      this.syncSavedButtons();
    } catch (error) {
      container.innerHTML = this.empty('umbrella-beach', 'No Long Weekends', 'Could not load long weekends for this country/year.');
    } finally {
      this.hideLoading();
    }
  }

  longWeekendCard(lw, num) {
    const id = `longweekend-${this.state.countryCode}-${lw.startDate}-${lw.endDate}`;
    const note = lw.needBridgeDay ? 'Requires taking a bridge day off' : 'No extra days off needed!';
    const tone = lw.needBridgeDay ? 'warning' : 'success';
    const plan = encodeURIComponent(JSON.stringify({ id, type: 'longweekend', title: `Long Weekend #${num}`, date: `${lw.startDate} - ${lw.endDate}`, subtitle: note, location: this.state.countryName, city: this.state.city, country: this.state.countryName }));
    const dates = this.formatRange(lw.startDate, lw.endDate);
    return `<div class="lw-card"><div class="lw-card-header"><span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${lw.dayCount} Days</span><button class="holiday-action-btn save-plan-btn" data-plan="${plan}"><i class="fa-regular fa-heart"></i></button></div><h3>Long Weekend #${num}</h3><div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${dates}</div><div class="lw-info-box ${tone}"><i class="fa-solid ${lw.needBridgeDay ? 'fa-info-circle' : 'fa-check-circle'}"></i> ${note}</div><div class="lw-days-visual">${this.rangeDays(lw.startDate, lw.endDate)}</div></div>`;
  }

  async convertCurrency(showToast = true) {
    const amount = Number(this.$('#currency-amount')?.value || 0);
    const from = this.$('#currency-from')?.value || 'USD';
    const to = this.$('#currency-to')?.value || 'EGP';
    try {
      if (!this.state.rates || this.state.ratesBase !== from) {
        const data = await this.api.getCurrencyRates(from);
        this.state.rates = data.rates;
        this.state.ratesBase = from;
      }
      const rate = this.state.rates[to];
      if (!rate) throw new Error('Selected currency is not available');
      const result = amount * rate;
      this.$('#currency-result').innerHTML = `<div class="conversion-display"><div class="conversion-from"><span class="amount">${this.money(amount)}</span><span class="currency-code">${from}</span></div><div class="conversion-equals"><i class="fa-solid fa-equals"></i></div><div class="conversion-to"><span class="amount">${this.money(result)}</span><span class="currency-code">${to}</span></div></div><div class="exchange-rate-info"><p>1 ${from} = ${rate.toFixed(4)} ${to}</p><small>Last updated: ${new Date().toLocaleString('en')}</small></div>`;
      this.renderPopularCurrencies(from);
    } catch (error) {
      if (showToast) this.toast(error.message, 'error');
    }
  }

  renderPopularCurrencies(base) {
    const codes = ['EUR', 'GBP', 'EGP', 'AED', 'SAR', 'JPY', 'CAD', 'INR'];
    const names = { EUR: 'Euro', GBP: 'British Pound', EGP: 'Egyptian Pound', AED: 'UAE Dirham', SAR: 'Saudi Riyal', JPY: 'Japanese Yen', CAD: 'Canadian Dollar', INR: 'Indian Rupee' };
    const flag = { EUR: 'eu', GBP: 'gb', EGP: 'eg', AED: 'ae', SAR: 'sa', JPY: 'jp', CAD: 'ca', INR: 'in' };
    this.$('#popular-currencies').innerHTML = codes.map((code) => `<div class="popular-currency-card" data-currency="${code}"><img src="https://flagcdn.com/w40/${flag[code]}.png" alt="${code}" class="flag"><div class="info"><div class="code">${code}</div><div class="name">${names[code]}</div></div><div class="rate">${this.state.rates?.[code]?.toFixed(4) || '-'}</div></div>`).join('');
  }

  swapCurrencies() {
    const from = this.$('#currency-from');
    const to = this.$('#currency-to');
    [from.value, to.value] = [to.value, from.value];
    this.convertCurrency();
  }

  async renderSunTimes() {
    const container = this.$('#sun-times-content');
    if (!container) return;

    if (this.state.cityLat == null || this.state.cityLon == null) {
      container.innerHTML = this.empty('sun', 'Location Needed', 'Select a city to see its sun times.');
      return;
    }

    this.showLoading('Getting sun times...');
    try {
      const today = new Date().toISOString().split('T')[0];
      const results = await this.api.getSunTimes(this.state.cityLat, this.state.cityLon, today);
      container.innerHTML = this.sunTimesMarkup(results, today);
    } catch (error) {
      container.innerHTML = this.empty('cloud-sun', 'Sun Times Unavailable', 'Could not load sun times for this location.');
    } finally {
      this.hideLoading();
    }
  }

  sunTimesMarkup(results, dateStr) {
    const fmt = (iso) => new Date(iso).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const dayLengthSeconds = results.day_length;
    const hours = Math.floor(dayLengthSeconds / 3600);
    const minutes = Math.floor((dayLengthSeconds % 3600) / 60);
    const percentOfDay = (dayLengthSeconds / 86400) * 100;
    const darkHours = 24 - hours - (minutes > 0 ? 1 : 0);
    const darkMinutes = (60 - minutes) % 60;
    const date = new Date(`${dateStr}T00:00:00`);

    const sunCard = (icon, label, time, sub) => `<div class="sun-time-card ${this.slug(label)}"><div class="icon"><i class="fa-solid ${icon}"></i></div><div class="label">${label}</div><div class="time">${time}</div><div class="sub-label">${sub}</div></div>`;

    return `<div class="sun-main-card">
      <div class="sun-main-header">
        <div class="sun-location"><h2><i class="fa-solid fa-location-dot"></i> ${this.state.city}</h2><p>Sun times for your selected location</p></div>
        <div class="sun-date-display"><div class="date">${date.toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}</div><div class="day">${date.toLocaleDateString('en', { weekday: 'long' })}</div></div>
      </div>
      <div class="sun-times-grid">
        ${sunCard('fa-moon', 'Dawn', fmt(results.civil_twilight_begin), 'Civil Twilight')}
        ${sunCard('fa-sun', 'Sunrise', fmt(results.sunrise), 'Golden Hour Start')}
        ${sunCard('fa-sun', 'Solar Noon', fmt(results.solar_noon), 'Sun at Highest')}
        ${sunCard('fa-sun', 'Sunset', fmt(results.sunset), 'Golden Hour End')}
        ${sunCard('fa-moon', 'Dusk', fmt(results.civil_twilight_end), 'Civil Twilight')}
        ${sunCard('fa-hourglass-half', 'Day Length', `${hours}h ${minutes}m`, 'Total Daylight')}
      </div>
    </div>
    <div class="day-length-card">
      <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
      <div class="day-progress"><div class="day-progress-bar"><div class="day-progress-fill" style="width: ${percentOfDay}%"></div></div></div>
      <div class="day-length-stats">
        <div class="day-stat"><div class="value">${hours}h ${minutes}m</div><div class="label">Daylight</div></div>
        <div class="day-stat"><div class="value">${percentOfDay.toFixed(1)}%</div><div class="label">of 24 Hours</div></div>
        <div class="day-stat"><div class="value">${darkHours}h ${darkMinutes}m</div><div class="label">Darkness</div></div>
      </div>
    </div>`;
  }

  handleSaveClick(e) {
    const btn = e.target.closest('.save-plan-btn, .event-card-save, .btn-event, .holiday-action-btn');
    if (!btn) return;

    const card = btn.closest('.event-card, .holiday-card, .lw-card');
    if (!btn.classList.contains('save-plan-btn') && !card) return;

    e.preventDefault();
    e.stopPropagation();

    let plan = null;

    try {
      if (btn.dataset.plan) {
        plan = JSON.parse(decodeURIComponent(btn.dataset.plan));
      } else {
        plan = this.extractPlanFromCard(card);
      }
    } catch (_) {
      plan = this.extractPlanFromCard(card);
    }

    if (!plan || !plan.id) {
      this.toast('Could not save this item', 'error');
      return;
    }

    const added = this.storage.save(plan);
    this.updatePlanBadges();
    this.markCardButtons(card, true);
    this.syncSavedButtons();

    if (this.currentView === 'my-plans') this.renderPlans();

    this.toast(added ? 'Saved to My Plans' : 'Already saved in My Plans', added ? 'success' : 'info');
  }

  extractPlanFromCard(card) {
    if (!card) return null;

    if (card.classList.contains('event-card')) {
      const title = card.querySelector('h3')?.textContent.trim() || 'Event';
      const category = card.querySelector('.event-card-category')?.textContent.trim() || 'Event';
      const info = [...card.querySelectorAll('.event-card-info div')].map((el) => el.textContent.trim());
      const dateText = info[0] || 'Flexible date';
      const location = info[1] || this.state.city || this.state.countryName || 'Destination';
      const image = card.querySelector('img')?.src || '';

      return {
        id: `event-${this.slug(title)}-${this.slug(dateText)}-${this.slug(location)}`,
        type: 'event',
        title,
        subtitle: category,
        category,
        date: dateText,
        location,
        image,
        city: this.state.city,
        country: this.state.countryName
      };
    }

    if (card.classList.contains('holiday-card')) {
      const title = card.querySelector('h3')?.textContent.trim() || 'Holiday';
      const subtitle = card.querySelector('.holiday-name')?.textContent.trim() || 'Public Holiday';
      const day = card.querySelector('.holiday-date-box .day')?.textContent.trim() || '';
      const month = card.querySelector('.holiday-date-box .month')?.textContent.trim() || '';
      const weekday = card.querySelector('.holiday-day-badge')?.textContent.trim() || '';
      const dateText = `${day} ${month} ${this.state.year}`.trim();

      return {
        id: `holiday-${this.state.countryCode}-${this.slug(title)}-${this.slug(dateText)}`,
        type: 'holiday',
        title,
        subtitle,
        date: dateText,
        weekday,
        location: this.state.countryName,
        country: this.state.countryName
      };
    }

    if (card.classList.contains('lw-card')) {
      const title = card.querySelector('h3')?.textContent.trim() || 'Long Weekend';
      const dateText = card.querySelector('.lw-dates')?.textContent.trim() || 'Flexible dates';
      const subtitle = card.querySelector('.lw-info-box')?.textContent.trim() || 'Long weekend plan';

      return {
        id: `longweekend-${this.state.countryCode}-${this.slug(title)}-${this.slug(dateText)}`,
        type: 'longweekend',
        title,
        subtitle,
        date: dateText,
        location: this.state.countryName,
        country: this.state.countryName
      };
    }

    return null;
  }

  markCardButtons(card, saved) {
    if (!card) return;
    card.querySelectorAll('.save-plan-btn, .event-card-save, .btn-event, .holiday-action-btn').forEach((btn) => {
      btn.classList.toggle('saved', saved);
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-solid', saved);
        icon.classList.toggle('fa-regular', !saved);
      }
    });
  }

  renderPlans() {
    const plans = this.storage.getAll();
    const filtered = this.state.filter === 'all' ? plans : plans.filter((plan) => plan.type === this.state.filter);
    this.$$('.plan-filter').forEach((btn) => btn.classList.toggle('active', btn.dataset.filter === this.state.filter));
    this.updatePlanBadges();
    this.$('#plans-content').innerHTML = filtered.length ? filtered.map((plan) => this.planCard(plan)).join('') : this.empty('heart-crack', 'No Saved Plans Yet', 'Start exploring and save holidays, events, or long weekends you like!');
    this.$$('.btn-plan-remove').forEach((btn) => btn.addEventListener('click', () => this.deletePlan(btn.dataset.id)));
  }

  planCard(plan) {
    const icon = plan.type === 'event' ? 'ticket' : plan.type === 'longweekend' ? 'umbrella-beach' : 'calendar-check';
    return `<div class="plan-card"><div class="plan-card-type ${plan.type}">${plan.type}</div><div class="plan-card-content"><h4>${plan.title}</h4><div class="plan-card-details"><div><i class="fa-solid fa-${icon}"></i>${plan.subtitle || plan.category || 'Saved plan'}</div><div><i class="fa-regular fa-calendar"></i>${plan.date || 'Flexible date'} ${plan.time ? `at ${plan.time}` : ''}</div><div><i class="fa-solid fa-location-dot"></i>${plan.location || plan.city || plan.country || 'Destination'}</div></div><div class="plan-card-actions"><button class="btn-plan-remove" data-id="${plan.id}"><i class="fa-solid fa-trash"></i> Delete</button></div></div></div>`;
  }

  updatePlanBadges() {
    const plans = this.storage.getAll();
    const count = plans.length;
    this.$('#stat-saved').textContent = count;
    this.$('#plans-count').textContent = count;
    this.$('#plans-count').classList.toggle('hidden', count === 0);
    this.$('#filter-all-count').textContent = count;
    this.$('#filter-holiday-count').textContent = plans.filter((p) => p.type === 'holiday').length;
    this.$('#filter-event-count').textContent = plans.filter((p) => p.type === 'event').length;
    this.$('#filter-lw-count').textContent = plans.filter((p) => p.type === 'longweekend').length;
  }

  syncSavedButtons() {
    this.$$('.save-plan-btn').forEach((btn) => {
      try {
        const plan = JSON.parse(decodeURIComponent(btn.dataset.plan));
        const saved = this.storage.has(plan.id);
        btn.classList.toggle('saved', saved);
        btn.querySelector('i')?.classList.toggle('fa-solid', saved);
        btn.querySelector('i')?.classList.toggle('fa-regular', !saved);
      } catch (_) {}
    });
  }

  async deletePlan(planId) {
    const ask = window.Swal
      ? await Swal.fire({
          title: 'Delete this plan?',
          text: 'This saved plan will be removed from this browser.',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, delete',
          cancelButtonText: 'Cancel',
          confirmButtonColor: '#6366f1',
          cancelButtonColor: '#6b7280',
          reverseButtons: true
        })
      : { isConfirmed: confirm('Delete this plan?') };

    if (!ask.isConfirmed) return;

    this.storage.remove(planId);
    this.renderPlans();
    this.syncSavedButtons();

    if (window.Swal) {
      Swal.fire({
        title: 'Deleted!',
        text: 'The plan has been removed.',
        icon: 'success',
        timer: 1400,
        showConfirmButton: false
      });
    } else {
      this.toast('Plan deleted', 'info');
    }
  }

  async clearPlans() {
    const ask = window.Swal
      ? await Swal.fire({
          title: 'Clear all plans?',
          text: 'This will delete all saved plans from this browser.',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, clear all',
          cancelButtonText: 'Cancel',
          confirmButtonColor: '#6366f1',
          cancelButtonColor: '#6b7280',
          reverseButtons: true
        })
      : { isConfirmed: confirm('Clear all plans?') };

    if (!ask.isConfirmed) return;

    this.storage.clear();
    this.renderPlans();
    this.syncSavedButtons();

    if (window.Swal) {
      Swal.fire({
        title: 'Cleared!',
        text: 'All plans have been removed.',
        icon: 'success',
        timer: 1400,
        showConfirmButton: false
      });
    } else {
      this.toast('All plans cleared', 'info');
    }
  }

  resetSelection() {
    this.countrySelect.value = 'EG';
    this.updateCountryDropdownText();
    this.onCountryChanged();
  }

  updateClock() {
    const now = new Date();
    this.$('#current-datetime').textContent = now.toLocaleString('en', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    this.$('#country-local-time') && (this.$('#country-local-time').textContent = this.getCountryTime(this.currentCountry));
  }

  getCountryTime(country) {
    const tz = country?.timezones?.[0];
    if (!tz || !tz.includes('UTC')) return new Date().toLocaleTimeString('en');
    return new Date().toLocaleTimeString('en');
  }

  showLoading(text = 'Loading...') {
    this.$('#loading-text').textContent = text;
    this.$('#loading-overlay').classList.remove('hidden');
  }

  hideLoading() {
    this.$('#loading-overlay').classList.add('hidden');
  }

  toast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'triangle-exclamation' : 'circle-info';
    toast.innerHTML = `<i class="fa-solid fa-${icon}"></i><span>${message}</span><button class="toast-close"><i class="fa-solid fa-xmark"></i></button>`;
    this.$('#toast-container').appendChild(toast);
    toast.querySelector('.toast-close').addEventListener('click', () => toast.remove());
    setTimeout(() => toast.remove(), 3500);
  }

  closeModal() { this.$('#modal-overlay').classList.add('hidden'); }
  toggleSidebar(open) {
    this.$('#sidebar')?.classList.toggle('open', open);
    this.$('#sidebar-overlay')?.classList.toggle('active', open);
    this.$('#sidebar-overlay')?.classList.toggle('hidden', !open);
  }

  empty(icon, title, text) {
    return `<div class="empty-state"><div class="empty-icon"><i class="fa-solid fa-${icon}"></i></div><h3>${title}</h3><p>${text}</p><button class="btn-primary" onclick="window.wanderlustApp.navigate('dashboard')"><i class="fa-solid fa-compass"></i> Back to Dashboard</button></div>`;
  }

  flagEmoji(code) {
    return code.toUpperCase().replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt()));
  }
  number(n) { return Number(n || 0).toLocaleString('en'); }
  money(n) { return Number(n || 0).toLocaleString('en', { maximumFractionDigits: 2, minimumFractionDigits: 2 }); }
  capitalize(s) { return String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1); }
  slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
  formatRange(start, end) { return `${new Date(start).toLocaleDateString('en', { month: 'short', day: 'numeric' })} - ${new Date(end).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}`; }
  rangeDays(start, end) {
    const out = [];
    const d = new Date(`${start}T00:00:00`);
    const last = new Date(`${end}T00:00:00`);
    while (d <= last) {
      const weekend = [5, 6].includes(d.getDay());
      out.push(`<div class="lw-day ${weekend ? 'weekend' : ''}"><span class="name">${d.toLocaleDateString('en', { weekday: 'short' })}</span><span class="num">${d.getDate()}</span></div>`);
      d.setDate(d.getDate() + 1);
    }
    return out.join('');
  }
  weatherIcon(code) {
    if ([0, 1].includes(code)) return 'fa-sun';
    if ([2, 3].includes(code)) return 'fa-cloud-sun';
    if ([45, 48].includes(code)) return 'fa-smog';
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'fa-cloud-rain';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'fa-snowflake';
    if ([95, 96, 99].includes(code)) return 'fa-cloud-bolt';
    return 'fa-cloud';
  }
  weatherText(code) {
    if ([0, 1].includes(code)) return 'Clear sky';
    if ([2, 3].includes(code)) return 'Partly cloudy';
    if ([45, 48].includes(code)) return 'Foggy';
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'Rainy';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snowy';
    if ([95, 96, 99].includes(code)) return 'Thunderstorm';
    return 'Cloudy';
  }
  weatherClass(code) {
    if ([0, 1].includes(code)) return 'weather-sunny';
    if ([2, 3].includes(code)) return 'weather-cloudy';
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'weather-rainy';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'weather-snowy';
    if ([95, 96, 99].includes(code)) return 'weather-stormy';
    if ([45, 48].includes(code)) return 'weather-foggy';
    return 'weather-default';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.wanderlustApp = new WanderlustApp();
  window.wanderlustApp.init();
});