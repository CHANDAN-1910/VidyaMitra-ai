import {
  useEffect,
  useState
} from "react";

import {

  getStates,

  createState

} from "../services/stateService";

export default function MultiState() {

  const [states, setStates] =
    useState([]);

  useEffect(() => {

    loadStates();

  }, []);

  const loadStates =
    async () => {

      const res =
        await getStates();

      setStates(
        res.data.data
      );

    };

  const addState =
    async () => {

      await createState({

        state_name:
          "Telangana",

        board_name:
          "State Board",

        language:
          "Telugu"

      });

      loadStates();

    };

  return (

    <div>

      <h1>
        🇮🇳 Multi-State System
      </h1>

      <button
        onClick={addState}
      >
        Add Telangana
      </button>

      {states.map((state) => (

        <div key={state.id}>

          <h3>
            {state.state_name}
          </h3>

          <p>
            {state.board_name}
          </p>

          <p>
            {state.language}
          </p>

        </div>

      ))}

    </div>

  );

}