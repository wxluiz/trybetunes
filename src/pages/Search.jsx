import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Header } from '../components/Header';

export class Search extends Component {
  render() {
    const { onInputChange, searchMusic } = this.props;
    const DOIS = 2;
    return (
      <div data-testid="page-search">
        <Header />
        <form className="form-Search" action="">
          <input
            className="input-Search"
            type="text"
            name="searchMusic"
            data-testid="search-artist-input"
            value={ searchMusic }
            onChange={ onInputChange }
          />
          <button
            disabled={ searchMusic.length < DOIS }
            className="search-button"
            type="button"
            data-testid="search-artist-button"
          >
            Pesquisar
          </button>
        </form>
      </div>
    );
  }
}

Search.propTypes = {
  onInputChange: PropTypes.func.isRequired,
  searchMusic: PropTypes.string.isRequired,
};

export default Search;
