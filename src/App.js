import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import TitrePlat from "./components/TitrePlat";
import Description from "./components/Description";
import Ingredients from "./components/Ingredients";
import Preparation from "./components/Preparation";
import Presentation from "./components/Presentation";

function App() {
  return (
    <div className="bg">

      <div className="container py-5">

        <div className="card shadow-lg p-4">

          <TitrePlat />

          <div className="section">
            <Description />
          </div>

          <div className="row">

            <div className="col-md-6 section">
              <Ingredients />
            </div>

            <div className="col-md-6 section">
              <Preparation />
            </div>

          </div>

          <div className="section">
            <Presentation />
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;