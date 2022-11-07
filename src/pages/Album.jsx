import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Header } from '../components/Header';
import getMusics from '../services/musicsAPI';
import { MusicCard } from '../components/MusicCard';
import { addSong, getFavoriteSongs, removeSong } from '../services/favoriteSongsAPI';
import { Loading } from './Loading';

export class Album extends Component {
  state = {
    albumInfo: [],
    loading: false,
    checked: {},
    favorites: [],
  };

  async componentDidMount() {
    const {
      match: {
        params: { id },
      },
    } = this.props;
    const music = await getMusics(id);
    this.setState({
      albumInfo: music,
      artist: music[0].artistName,
      album: music[0].collectionName,
      albumImage: music[0].artworkUrl100,
    }, this.getFav);
  }

  async getFav() {
    const fav = await getFavoriteSongs();
    const { albumInfo } = this.state;
    const favoriteMusics = fav
      .filter((favorite) => favorite.artistId === albumInfo[0].artistId);
    this.setState({ favorites: favoriteMusics });
    if (favoriteMusics.length > 0) {
      this.setState({ loading: true }, () => {
        favoriteMusics.forEach((music) => {
          this.setState((prevState) => ({
            checked: { ...prevState.checked, [music.trackName]: true },
            loading: false,
          }));
        });
      });
    }
  }

  onInputChange = ({ target }) => {
    const { name, id, checked } = target;
    this.setState((prevState) => ({
      checked: { ...prevState.checked, [name]: checked },
    }));
    if (checked) {
      this.setState({ loading: true }, async () => {
        const { albumInfo } = this.state;
        const musicas = albumInfo.slice(1);
        const saveSong = musicas.find((musica) => musica.trackId === (+id));
        await addSong(saveSong);
        this.setState({ loading: false });
      });
    } else {
      this.setState({ loading: true }, async () => {
        const { albumInfo } = this.state;
        const musicas = albumInfo.slice(1);
        const remove = musicas.find((musica) => musica.trackId === (+id));
        await removeSong(remove);
        this.setState({ loading: false });
      });
    }
  };

  render() {
    const {
      albumInfo,
      artist,
      album,
      albumImage,
      loading,
      checked,
      favorites,
    } = this.state;

    const onlyMusics = albumInfo.slice(1);

    return (
      <div data-testid="page-album">
        <Header />
        {
          loading
            ? <Loading />
            : (
              <>
                <div>
                  <img src={ albumImage } alt={ album } />
                  <h3 data-testid="artist-name">{artist}</h3>
                  <h4 data-testid="album-name">{album}</h4>
                </div>
                <ul>
                  {onlyMusics.map((music) => (
                    <li key={ music.trackId }>
                      <MusicCard
                        trackName={ music.trackName }
                        previewUrl={ music.previewUrl }
                        trackId={ music.trackId }
                        onInputChange={ this.onInputChange }
                        checked={ checked[music.trackName] }
                        value={ favorites }
                      />
                    </li>
                  ))}
                </ul>
              </>

            )
        }
      </div>
    );
  }
}

Album.propTypes = {
  match: PropTypes.shape({
    params: PropTypes.shape({
      id: PropTypes.string,
    }),
  }).isRequired,
};

export default Album;
