/* eslint-disable */
describe('Flujo de Usuario: Filtros', () => {
  it('El usuario filtra por una categoría y ve los resultados', () => {
    cy.visit('/')
    cy.contains('Prueba Vacío').should('be.visible')
    cy.contains('Prueba Vacío').click()
    cy.contains('No hay productos en esta categoría.').should('be.visible')
  })
})