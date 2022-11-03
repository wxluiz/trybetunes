import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';
import PropTypes from 'prop-types';

export class Loading extends Component {
  render() {
    const { isLoading } = this.props;
    if (isLoading) {
      return <h2>Carregando...</h2>;
    }
    return (
      <Redirect to="/search" />
    );
  }
}

Loading.propTypes = {
  isLoading: PropTypes.bool.isRequired,
};

export default Loading;
