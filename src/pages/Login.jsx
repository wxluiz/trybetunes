import React, { Component } from 'react';
import PropTypes from 'prop-types';

export class Login extends Component {
  render() {
    const { nameUser, onInputChange, buttonSaveUser } = this.props;
    const TRES = 3;
    return (
      <div data-testid="page-login">
        <form onSubmit={ buttonSaveUser }>
          <label htmlFor="nameUser">
            Nome
            <input
              type="text"
              id="nameUser"
              name="nameUser"
              data-testid="login-name-input"
              value={ nameUser }
              onChange={ onInputChange }
            />
          </label>
          <button
            disabled={ nameUser.length < TRES }
            type="submit"
            data-testid="login-submit-button"
            onClick={ buttonSaveUser }
          >
            Entrar

          </button>
        </form>
      </div>
    );
  }
}

Login.propTypes = {
  nameUser: PropTypes.string.isRequired,
  onInputChange: PropTypes.func.isRequired,
  buttonSaveUser: PropTypes.func.isRequired,
};

export default Login;
