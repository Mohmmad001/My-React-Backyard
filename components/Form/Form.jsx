
import "./Form.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form(props) {
  const [error, setError] = useState("");
  const [correct, setCorrect] = useState("");
  const navigate = useNavigate();
  async function Submit(e) {
    e.preventDefault();

    const body = {};

    props.inputs.forEach((obj) => {
      body[obj.label] = props.states[obj.label].state;
    });

    (props.CheckBox || []).forEach((obj) => {
      body[obj.label] = obj.state;
    });

    console.log(`body: ${body}`);

    try {
      const res = await fetch(props.action, {
        method: props.method,
        headers: {
          "Content-Type": "application/json",
          Authorization: props.authJWT ? localStorage.getItem("token") : "",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      console.log(data);

      if (res.ok) {
        if (props.token) {
          localStorage.setItem("token", `Bearer ${data.token}`);
        }
        setCorrect("Success!");

        if (props.onSucess) {
          props.onSucess(data);
        }

        if (props.username) {
          navigate(`/${body.username}/job`);
        } else {
          navigate(props.navTo);
        }
      } else {
        localStorage.clear();
        setError(data.msg);
      }
    } catch (error) {
      setError("Something went wrong. Please try again.");
    }
  }

  const List = props.inputs.map((obj) => {
    return (
      <div key={obj.label}>
        <label htmlFor={obj.label}>{obj.label}</label>
        <input
          type={obj.type}
          id={obj.label}
          name={obj.label}
          value={props.states[obj.label].state}
          onChange={(e) => {
            props.states[obj.label].setState(e.target.value);
          }}
        />
      </div>
    );
  });

  const checkBox = (props.CheckBox || []).map((obj) => {
    const options = obj.options.map((select) => {
      return (
        <option key={select} value={select}>
          {select}
        </option>
      );
    });

    return (
      <div key={obj.label}>
        <label htmlFor={obj.label}>{obj.label}</label>
        <select
          name={obj.label}
          id={obj.label}
          value={obj.state}
          onChange={(e) => obj.setState(e.target.value)}
        >
          {options}
        </select>
      </div>
    );
  });

  return (
    <form onSubmit={(e) => Submit(e)}>
      <div className="title">{props.title}</div>
      {List}
      {checkBox}
      {props.footer}
      <button type={props.button.type}>{props.button.name}</button>
      <div className="error">{error}</div>
      <div className="correct">{correct}</div>
    </form>
  );
}

// use state for every input dynamicly
