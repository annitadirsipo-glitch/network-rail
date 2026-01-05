
import React from 'react';
import { mount } from '@cypress/react';
import App from '../../src/App';
import { BrowserRouter } from 'react-router-dom';

describe('<App />', () => {
  it('renders the App component', () => {
    mount(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    cy.get('.navbar-wrapper').should('be.visible');
    cy.get('.footer').should('be.visible');
  });

  it('checks if the navbar and footer have full width', () => {
    mount(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );

    cy.get('.navbar-wrapper').should('have.css', 'width', '1440px');
    cy.get('.footer').should('have.css', 'width', '1440px');
  });
});
