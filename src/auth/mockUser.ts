// Usuario de prueba para desarrollo. Datos ficticios.
// Reemplazar o eliminar cuando exista autenticación real.

export interface MockUser {
  name: string
  email: string
  password: string
}

export const MOCK_USER: MockUser = {
  name: 'Dra. Laura Gómez',
  email: 'demo@odontocitas.test',
  password: 'Demo1234',
}
