import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import searchAlbumsAPI from '../services/searchAlbumsAPI';
import { Loading } from './Loading';

export class Search extends Component {
  state = {
    searchMusic: '',
    albumEmpty: false,
    albuns: [],
  };

  onInputChange = ({ target }) => {
    const { name, value } = target;
    this.setState({
      [name]: value,
    });
  };

  onClickSearch = async (event) => {
    event.preventDefault();
    const { searchMusic } = this.state;
    this.setState({ loading: true }, async () => {
      const data = await searchAlbumsAPI(searchMusic);
      const empty = data.length === 0;
      this.setState({
        searchMusic: '',
        albumEmpty: empty,
        artist: searchMusic,
        albuns: data,
        loading: false,
      });
    });
  };

  render() {
    const { searchMusic, albumEmpty, artist, albuns, loading } = this.state;
    const DOIS = 2;
    const showAlbum = albumEmpty ? (
      <p>Nenhum álbum foi encontrado</p>
    ) : (
      <>
        <p>{ `Resultado de álbuns de: ${artist}` }</p>
        <ul className="album-list">
          {albuns.map((album) => (
            <li className="album-card" key={ album.collectionName }>
              <Link
                data-testid={ `link-to-album-${album.collectionId}` }
                to={ `/album/${album.collectionId}` }
              >
                <img
                  className="album-image"
                  src={ album.artworkUrl100 }
                  alt={ album.collectionName }
                />
                <h4>{ album.collectionName }</h4>
                <p>{ album.artistName }</p>
              </Link>
            </li>
          ))}
        </ul>
      </>
    );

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
            onChange={ this.onInputChange }
          />
          <button
            disabled={ searchMusic.length < DOIS }
            className="search-button"
            type="button"
            data-testid="search-artist-button"
            onClick={ this.onClickSearch }
          >
            Pesquisar
          </button>
        </form>
        <div className="albuns">
          {
            loading ? <Loading />
              : showAlbum
          }
        </div>
      </div>
    );
  }
}

export default Search;
