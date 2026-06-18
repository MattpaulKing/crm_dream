// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    interface Locals {
      user: import('$lib/server/auth').SessionValidationResult['user'];
      userGroups: import('$lib/server/auth').SessionValidationResult['usersGroups'];
      session: import('$lib/server/auth').SessionValidationResult['session'];
    }

    // interface Error {}
    interface PageData {
      user: import('$lib/server/auth').SessionValidationResult['user'];
    }
    // interface PageState {}
    // interface Platform {}
  }
}

export { };
