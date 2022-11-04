import React from 'react';
import { Redirect, Route, Switch } from 'react-router-dom';
import { Album } from './pages/Album';
import { Favorites } from './pages/Favorites';
import { Login } from './pages/Login';
import { NotFound } from './pages/NotFound';
import { Profile } from './pages/Profile';
import { ProfileEdit } from './pages/ProfileEdit';
import { Search } from './pages/Search';
import { Loading } from './pages/Loading';
import { createUser } from './services/userAPI';
import './App.css';

class App extends React.Component {
  state = {
    nameUser: '',
    searchMusic: '',
  };

  onInputChange = ({ target }) => {
    const { name, value } = target;
    this.setState({
      [name]: value,
    });
  };

  buttonSaveUser = async () => {
    const { nameUser } = this.state;
    this.setState({ isLoading: true }, async () => {
      await createUser({ name: nameUser });
      this.setState({
        isLoading: false,
        validUsername: true,
      });
    });
  };

  render() {
    const { nameUser, isLoading, validUsername, searchMusic } = this.state;
    return (
      <div className="App">

        <Switch>
          <Route
            exact
            path="/"
          >
            { isLoading ? <Loading /> : <Login
              nameUser={ nameUser }
              isLoading={ isLoading }
              onInputChange={ this.onInputChange }
              buttonSaveUser={ this.buttonSaveUser }
            /> }
            { validUsername ? <Redirect to="/search" /> : null}
          </Route>
          <Route
            exact
            path="/loading"
            render={ () => <Loading isLoading={ isLoading } /> }
          />
          <Route
            exact
            path="/search"
            render={ () => (
              <Search
                onInputChange={ this.onInputChange }
                searchMusic={ searchMusic }
              />
            ) }
          />
          <Route exact path="/album/:id" component={ Album } />
          <Route exact path="/favorites" component={ Favorites } />
          <Route exact path="/profile" component={ Profile } />
          <Route exact path="/profile/edit" component={ ProfileEdit } />
          <Route component={ NotFound } />
        </Switch>

      </div>
    );
  }
}

export default App;
