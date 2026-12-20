<?php
// Anfrageformular der Kontaktseite (src/components/Anfrageformular.astro).
// Verschickt die Anfrage per mail() an Bea und leitet auf die Dankeseite weiter.
// Keine Speicherung, keine Cookies, keine Fremddienste.

const EMPFAENGER = 'bea.eder@ederandfriends.com';
const ABSENDER   = 'website@ederandfriends.com';
const DANKE      = '/anfrage-gesendet/';
const FEHLER     = '/kontakt/?fehler=1#anfrage';

// Erlaubte Produkte (id => Name). Die Datei erzeugt der Build aus src/data/produkte.json.
$liste = json_decode((string) @file_get_contents(__DIR__ . '/anfrage-produkte.json'), true);
define('PRODUKTE', is_array($liste) ? $liste : ['erstgespraech' => 'Allgemeines Erstgespräch']);

function weiter(string $ziel): void {
  header('Location: ' . $ziel, true, 303);
  exit;
}

function feld(string $name, int $max): string {
  $wert = isset($_POST[$name]) && is_string($_POST[$name]) ? trim($_POST[$name]) : '';
  return function_exists('mb_substr') ? mb_substr($wert, 0, $max, 'UTF-8') : substr($wert, 0, $max);
}

// Eine Zeile ohne Zeilenumbrüche (gegen Header-Injection).
function zeile(string $s): string {
  return trim(preg_replace('/[\r\n\t]+/', ' ', $s));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') weiter('/kontakt/#anfrage');

// Spamschutz 1: verstecktes Feld muss leer sein. Bots bekommen trotzdem die Dankeseite.
if (feld('website', 200) !== '') weiter(DANKE);

// Spamschutz 2: Zwischen Seitenaufruf und Absenden müssen mindestens 3 Sekunden liegen.
$t = (int) feld('t', 20);
if ($t > 0 && time() - $t < 3) weiter(DANKE);

$produktId = feld('produkt', 60);
$produkt   = PRODUKTE[$produktId] ?? 'Allgemeines Erstgespräch';
$name      = zeile(feld('name', 120));
$firma     = zeile(feld('firma', 160));
$email     = zeile(feld('email', 160));
$telefon   = zeile(feld('telefon', 60));
$nachricht = feld('nachricht', 5000);

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) weiter(FEHLER);

$text  = "Neue Anfrage über ederandfriends.com\n\n";
$text .= "Produkt:   $produkt\n";
$text .= "Name:      $name\n";
$text .= "Firma:     " . ($firma !== '' ? $firma : '–') . "\n";
$text .= "E-Mail:    $email\n";
$text .= "Telefon:   " . ($telefon !== '' ? $telefon : '–') . "\n\n";
$text .= "Nachricht:\n" . ($nachricht !== '' ? $nachricht : '–') . "\n";

$betreff = '=?UTF-8?B?' . base64_encode("Anfrage: $produkt – $name") . '?=';
$kopf = [
  'From: eder & friends Website <' . ABSENDER . '>',
  'Reply-To: ' . $email,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];

$ok = mail(EMPFAENGER, $betreff, $text, implode("\r\n", $kopf), '-f' . ABSENDER);
weiter($ok ? DANKE : FEHLER);
