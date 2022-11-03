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

class App extends React.Component {
  state = {
    nameUser: '',
    isLoading: false,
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
      });
    });
  };

  render() {
    const { nameUser, isLoading } = this.state;
    return (
      <div className="App">

        <Switch>
          <Route
            exact
            path="/"
            render={ () => (
              isLoading ? <Redirect to="/loading" /> : <Login
                nameUser={ nameUser }
                isLoading={ isLoading }
                onInputChange={ this.onInputChange }
                buttonSaveUser={ this.buttonSaveUser }
              />) }
          />
          <Route
            exact
            path="/loading"
            render={ () => <Loading isLoading={ isLoading } /> }
          />
          <Route exact path="/search" component={ Search } />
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
