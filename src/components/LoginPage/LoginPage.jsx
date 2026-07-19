import React, { useState } from "react";
import FrontPageImage from "../../assets/FrontPage/Front-Page-Image.png";

import {
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Formik } from "formik";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-6">
      {/* Main Container */}
      <div className="w-full max-w-7xl h-[90vh] bg-white rounded-3xl border border-green-200 shadow-xl overflow-hidden">
        <div className="flex h-full">
          {/* Left Side */}
          <div className="hidden lg:flex lg:w-1/2">
            <img
              src={FrontPageImage}
              alt="Hospital"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-10">
            <div className="w-full max-w-md">
              <h1 className="text-4xl font-bold text-green-700 mb-2">
                Welcome Back
              </h1>

              <p className="text-gray-500 mb-8">Sign in to continue</p>

              <Formik
                initialValues={{ code: "", app_password: "" }}
                onSubmit={async (values, {  setValues }) => {
                  console.log(values);
                  setvalues({ code: "", app_password: "" });
                  
                }}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                }) => (
                  <form onSubmit={handleSubmit} >
                    {/* Username */}

                    <div className="mb-4">
                      <TextField
                        fullWidth
                        label="Username"
                        name="code"
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.username && Boolean(errors.username)}
                        helperText={touched.username && errors.username}
                      />
                    </div>

                    {/* Password */}

                    <div className="mb-4">
                      <FormControl
                        fullWidth
                        error={touched.password && Boolean(errors.password)}
                      >
                        <InputLabel>Password</InputLabel>

                        <OutlinedInput
                          name="app_password"
                          type={showPassword ? "text" : "password"}
                          value={values.password}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          label="Password"
                          endAdornment={
                            <InputAdornment position="end">
                              <IconButton
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                onMouseUp={handleMouseUpPassword}
                                edge="end"
                              >
                                {showPassword ? (
                                  <VisibilityOff />
                                ) : (
                                  <Visibility />
                                )}
                              </IconButton>
                            </InputAdornment>
                          }
                        />

                        {touched.password && errors.password && (
                          <FormHelperText>{errors.password}</FormHelperText>
                        )}
                      </FormControl>
                    </div>

                    <Button
                      type="submit"
                      variant="contained"
                      fullWidth
                      class="w-full bg-green-500 hover:bg-green-600 
                      text-white py-2 rounded-xl text-lg font-semibold transition"
                    >
                      Login
                    </Button>
                  </form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
