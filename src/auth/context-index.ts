/**
 * @fileoverview Barrel for the platform-neutral auth context. Exposed via
 * `@sudobility/auth_lib/auth-context`.
 *
 * Plain React with no Firebase SDK on any platform: libraries that only read
 * auth state (`useAuthUser`, `useIsLoggedIn`) import this, not `auth-js`
 * (Firebase JS SDK) or `auth-native` (`@react-native-firebase/auth`). Web
 * bundlers follow the native hook's `require`, so `auth-native` breaks a web
 * build wherever `@react-native-firebase/auth` happens to be installed.
 */

export * from './types';
export {
  createFirebaseAuthContext,
  useIsLoggedIn,
  useAuthUser,
  type FirebaseAuthContext,
} from './context';
