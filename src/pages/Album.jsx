import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Header } from '../components/Header';
import getMusics from '../services/musicsAPI';
import { MusicCard } from '../components/MusicCard';
import { addSong } from '../services/favoriteSongsAPI';
import { Loading } from './Loading';

export class Album extends Component {
  state = {
    albumInfo: [],
    loading: false,
    musicsCheck: {},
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
    });
  }

  onInputChange = ({ target }) => {
    const { name, id, checked } = target;
    this.setState((prevState) => ({
      musicsCheck: { ...prevState.musicsCheck, [name]: checked },
    }));
    if (checked) {
      this.setState({ loading: true }, async () => {
        const { albumInfo } = this.state;
        const musicas = albumInfo.slice(1);
        const saveSong = musicas.find((musica) => musica.trackId === +id);
        await addSong(saveSong);
        this.setState({ loading: false });
      });
    }
  };

  render() {
    const { albumInfo, artist, album, albumImage, loading, musicsCheck } = this.state;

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
                  {albumInfo.map((music) => (
                    music.previewUrl
                      ? (
                        <li key={ music.trackId }>
                          <MusicCard
                            trackName={ music.trackName }
                            previewUrl={ music.previewUrl }
                            trackId={ music.trackId }
                            onInputChange={ this.onInputChange }
                            musicsCheck={ musicsCheck[music.trackName] }
                          />
                        </li>
                      ) : null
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
