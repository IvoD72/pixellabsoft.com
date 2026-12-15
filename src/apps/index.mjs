/**
 * Списъкът с приложенията, в реда, в който се показват на началната страница.
 *
 * Приложение без `legal` (правни текстове тук) сочи към собствения си сайт
 * през `external` — Sortis има sortis.pro. Приложение със статус „soon" няма
 * правни страници, докато не влезе в магазините.
 */
import konspekt from './konspekt.mjs';
import sortis from './sortis.mjs';
import glagoli from './glagoli.mjs';
import sroko from './sroko.mjs';
import calvio from './calvio.mjs';
import lingbolt from './lingbolt.mjs';
import photopick from './photopick.mjs';
import pixelFood from './pixel-food.mjs';
import mebelo from './mebelo.mjs';

// Първо тези, които са в магазините; после тестваните и идващите.
// Order = homepage order (Ivo 09.12.2026: Pixel Food and Pixo on top, Sroko is not a priority).
export const APPS = [pixelFood, glagoli, lingbolt, sortis, photopick, sroko, konspekt, mebelo, calvio];
