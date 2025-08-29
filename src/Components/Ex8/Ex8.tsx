import React, { useReducer, useState } from "react";

type State = {
  loading: boolean;
  success: boolean;
  error: string | null;
};

type Action =
  | { type: "SUBMIT" }
  | { type: "SUCCESS" }
  | { type: "ERROR"; payload: string }
  | { type: "RESET" };

const initialState: State = {
  loading: false,
  success: false,
  error: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SUBMIT":
      return { loading: true, success: false, error: null };
    case "SUCCESS":
      return { loading: false, success: true, error: null };
    case "ERROR":
      return { loading: false, success: false, error: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export default function Ex4() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    dispatch({ type: "SUBMIT" });
    setTimeout(() => {
      const u = username.trim();
      const p = password.trim();

      if (u === "nhtt" && p === "123456") {
        dispatch({ type: "SUCCESS" });
      } else {
        dispatch({ type: "ERROR", payload: "Tên đăng nhập hoặc mật khẩu sai." });
      }
    }, 1200);
  };



  return (
    <div>
      <h2> Đăng nhập</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Tên người dùng
        </label>
        <input
          placeholder="Nhập tên"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={state.loading}
        />

        <label>
          Mật khẩu
        </label>
        <input
          placeholder="Nhập mật khẩu"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={state.loading}
        />

        <button
          type="submit"
          disabled={state.loading}
        >
          {state.loading ? "Đang đăng nhập" : "Đăng nhập"}
        </button>
      </form>

      <div>
        {state.loading && <span>Đang đăng nhập</span>}
        {state.success && (
          <span>
             Đăng nhập thành công!
          </span>
        )}
        {!!state.error && (
          <span>
             {state.error}
          </span>
        )}
      </div>

      {state.success && (
        <button
          onClick={() => {
            setUsername("");
            setPassword("");
            dispatch({ type: "RESET" });
          }}
        >
          Đăng nhập lại
        </button>
      )}
    </div>
  );
}