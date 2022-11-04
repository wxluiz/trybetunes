import React, { Component } from 'react';
import { Link } from 'react-router-dom';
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
      <header className="header" data-testid="header-component">
        <div className="nome">
          {loading ? <Loading />
            : <h4 data-testid="header-user-name">{ username }</h4> }
        </div>

        <Link
          data-testid="link-to-search"
          to="/search"
          className="link um"
        >
          Search
        </Link>
        <Link
          data-testid="link-to-favorites"
          to="/favorites"
          className="link"
        >
          Favorites
        </Link>
        <Link
          data-testid="link-to-profile"
          to="/profile"
          className="link"
        >
          Profile
        </Link>

      </header>
    );
  }
}

export default Header;
