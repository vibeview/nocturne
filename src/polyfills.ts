// TV browsers run older Chromium (Samsung Tizen 5.5: Chrome 69). The build lowers
// syntax (scripts/build-tv.mjs); these fill the newer built-ins the app and its
// libraries call. core-js changes nothing where a browser already has them.
import 'core-js/actual/array/at';
import 'core-js/actual/string/at';
import 'core-js/actual/object/has-own';
import 'core-js/actual/string/replace-all';
import 'core-js/actual/array/find-last';
import 'core-js/actual/array/find-last-index';
// Missing before Chrome 76 (Tizen 5.5 is Chrome 69).
import 'core-js/actual/global-this';
import 'core-js/actual/object/from-entries';
import 'core-js/actual/promise/all-settled';
import 'core-js/actual/string/match-all';
import 'core-js/actual/queue-microtask';
import 'core-js/actual/symbol/description';
