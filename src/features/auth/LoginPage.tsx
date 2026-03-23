import type { ReactElement } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store";
import { clearError, login } from "../../store/authSlice";
import type { LoginCredentials } from "../../types/auth";
import "./LoginPage.scss";

export default function LoginPage(): ReactElement {
  const dispatch = useAppDispatch();

  //Called at the top of the component — this gives you the function

  /* 
  The reason useNavigate() itself has to be at the top of the component (not inside the handler) is because it's a hook. 
  And hooks can only be called at the top level of a component, never inside functions, loops, or conditionals. 
  That's one of React's core rules. 
  */

  const navigate = useNavigate();

  const { loggedIn, loading, error } = useAppSelector((state) => state.auth);

  // useForm replaces the old manual handleChange + state object.
  // register wires each input to the form, handleSubmit runs validation before
  // calling our submit handler, and formState exposes errors per field.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginCredentials>();

  // Redirect to (/buildings) once the user is successfully logged in.
  // useEffect watches loggedIn so this runs whenever auth state changes.
  useEffect(() => {
    if (loggedIn) {
      navigate("/buildings");
    }
  }, [loggedIn, navigate]);

  // Clear any previous API errors when the component first mounts
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Called inside the submit handler — this actually triggers the navigation
  const onSubmit = (data: LoginCredentials): void => {
    // ...check credentials...
    dispatch(login(data)); // ← this is where navigation happens
  };

  return (
    <div className="background-cover">
      <div className="login-aside">
        <div className="login-aside-inner">
          <h2 className="login-title">BUILDING MANAGER</h2>
          <div className="login-wrapper">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <div
                className={`form-group ${errors.username ? "has-error" : ""}`}
              >
                <label htmlFor="username">Email</label>
                <input
                  id="username"
                  type="email"
                  className="form-control"
                  // register connects this input to react-hook-form and sets validation rules
                  {...register("username", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
                {errors.username && (
                  <span className="help-block">{errors.username.message}</span>
                )}
              </div>

              <div
                className={`form-group ${errors.password ? "has-error" : ""}`}
              >
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  className="form-control"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                {errors.password && (
                  <span className="help-block">{errors.password.message}</span>
                )}
              </div>

              {/* API-level error from Redux -- shown after a failed login attempt */}
              {error && (
                <div className="form-group">
                  <span className="help-block api-error">{error}</span>
                </div>
              )}

              <div className="form-group">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </div>

              <div className="divider" />
              <Link to="/forgotten-password" className="dist-cta-link">
                Forgot password
              </Link>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
