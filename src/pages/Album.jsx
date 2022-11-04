import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Header } from '../components/Header';
import getMusics from '../services/musicsAPI';
import { MusicCard } from '../components/MusicCard';

export class Album extends Component {
  state = {
    albumInfo: [],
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

  render() {
    const { albumInfo, artist, album, albumImage } = this.state;

    return (
      <div data-testid="page-album">
        <Header />
        <div>
          <img src={ albumImage } alt={ album } />
          <h3 data-testid="artist-name">{ artist }</h3>
          <h4 data-testid="album-name">{ album }</h4>
        </div>
        <ul>
          { albumInfo.map((music) => (
            music.previewUrl
              ? (
                <li key={ music.trackId }>
                  <MusicCard
                    trackName={ music.trackName }
                    previewUrl={ music.previewUrl }
                  />
                </li>
              ) : ''
          )) }
        </ul>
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
