export const environment = {
  production: false,

  auth0: {
    domain: 'dev-u24peg2df25qv775.eu.auth0.com',
    clientId: 'hnVC8uIhWg1kxlvTyt7AOtUTRm7EUqv',
    authorizationParams: {
      redirect_uri: window.location.origin,
      audience: 'https://api.resolvehq.com',
      scope: 'openid profile email',
    },
  },
};