import React, { Component } from 'react';
import { Loading } from '../pages/Loading';
import { getUser } from '../services/userAPI';

export class Header extends Component {
  state = {
    loading: true,
    username: '',
  };

  async componentDidMount() {
    const getUserName = await getUser();
    this.setState({
      loading: false,
      username: getUserName.name,
    });
  }

  render() {
    const { loading, username } = this.state;
    return (
      <header data-testid="header-component">

        {loading ? <Loading /> : <h4 data-testid="header-user-name">{ username }</h4> }

      </header>
    );
  }
}

export default Header;
