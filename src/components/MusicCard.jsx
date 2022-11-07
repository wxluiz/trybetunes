import React, { Component } from 'react';
import PropTypes from 'prop-types';

export class MusicCard extends Component {
  render() {
    const {
      trackName,
      previewUrl,
      trackId,
      onInputChange,
      musicsCheck,
    } = this.props;
    return (
      <div>
        <span>{ trackName }</span>

        <audio data-testid="audio-component" src={ previewUrl } controls>
          <track kind="captions" />
          <code>audio</code>
        </audio>

        <label htmlFor={ trackId }>
          <input
            type="checkbox"
            id={ trackId }
            name={ trackName }
            data-testid={ `checkbox-music-${trackId}` }
            onChange={ onInputChange }
            checked={ musicsCheck }
          />
        </label>

      </div>
    );
  }
}

MusicCard.propTypes = {
  trackName: PropTypes.string.isRequired,
  previewUrl: PropTypes.string.isRequired,
  trackId: PropTypes.number.isRequired,
  onInputChange: PropTypes.func.isRequired,
  musicsCheck: PropTypes.bool.isRequired,
};

export default MusicCard;
