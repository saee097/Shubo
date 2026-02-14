import { Link, useNavigate } from "react-router-dom";
import { BsApple } from "react-icons/bs";
import { useFormik } from "formik";
import Fimg from "./images/front.jpg";

function Signup() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirm_password: "",
      terms: false,
    },

    validate: (values) => {
      const errors = {};
      if (!values.name) errors.name = "Name is required";
      if (!values.email) {
        errors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(values.email)) {
        errors.email = "Email is invalid";
      }
      if (!values.password) errors.password = "Password is required";
      if (!values.confirm_password) {
        errors.confirm_password = "Confirm Password is required";
      } else if (values.password !== values.confirm_password) {
        errors.confirm_password = "Passwords do not match";
      }
      if (!values.terms) errors.terms = "You must accept terms & conditions";
      return errors;
    },

    onSubmit: (values, { resetForm }) => {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const emailExists = users.some((user) => user.email === values.email);
      if (emailExists) {
        alert("Email already registered ");
        return;
      }

      users.push(values);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Account created successfully!");
      resetForm();
      navigate("/login");
    },
  });

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-6">
        {/* Container */}
        <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white shadow-2xl rounded-lg overflow-hidden">
          {/* Image - hidden on small devices */}
          <div className="md:w-1/2 hidden md:block relative">
            <img
              src={Fimg}
              alt="Signup"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-start p-6">
              <h2 className="text-white text-2xl sm:text-3xl font-bold mb-2">
                iPhone 17 Pro – Innovation in Your Hands
              </h2>
              <p className="text-white text-sm sm:text-base">
                Blazing speed, stunning design, and cutting-edge tech – adored
                by millions globally.
              </p>
            </div>
          </div>

          <div className="md:w-1/2 w-full flex items-center justify-center">
            <div className="w-full p-6 sm:p-8">
              <Link
                to="/"
                className="flex items-center gap-2 pb-4 text-[#AE4343] font-semibold"
              >
                <BsApple size={36} />
                <span className="text-black/80 text-2xl sm:text-3xl font-semibold">
                  Apple
                </span>
              </Link>

              <h1 className="text-xl sm:text-2xl font-semibold pb-2">
                Create an account
              </h1>
              <p className="text-gray-600 text-sm sm:text-base pb-4">
                Please enter your details to sign up
              </p>

              <form autoComplete="off" onSubmit={formik.handleSubmit}>
                <div className="py-2">
                  <label
                    htmlFor="name"
                    className="block font-medium text-gray-600"
                  >
                    Name <span className="text-[#AE4343]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.name}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400 bg-white sm:py-3 sm:px-4"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <p className="text-[#AE4343] text-sm mt-1">
                      {formik.errors.name}
                    </p>
                  )}
                </div>

                <div className="py-2">
                  <label
                    htmlFor="email"
                    className="block font-medium text-gray-600"
                  >
                    Email <span className="text-[#AE4343]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400 bg-white sm:py-3 sm:px-4"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-[#AE4343] text-sm mt-1">
                      {formik.errors.email}
                    </p>
                  )}
                </div>

                <div className="py-2">
                  <label
                    htmlFor="password"
                    className="block font-medium text-gray-600"
                  >
                    Password <span className="text-[#AE4343]">*</span>
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400 bg-white sm:py-3 sm:px-4"
                  />
                  {formik.touched.password && formik.errors.password && (
                    <p className="text-[#AE4343] text-sm mt-1">
                      {formik.errors.password}
                    </p>
                  )}
                </div>

                <div className="py-2">
                  <label
                    htmlFor="confirm_password"
                    className="block font-medium text-gray-600"
                  >
                    Confirm Password <span className="text-[#AE4343]">*</span>
                  </label>
                  <input
                    type="password"
                    id="confirm_password"
                    name="confirm_password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.confirm_password}
                    className="w-full py-2 px-3 border rounded-lg outline-none border-gray-400 bg-white sm:py-3 sm:px-4"
                  />
                  {formik.touched.confirm_password &&
                    formik.errors.confirm_password && (
                      <p className="text-[#AE4343] text-sm mt-1">
                        {formik.errors.confirm_password}
                      </p>
                    )}
                </div>

                <div className="flex items-center mt-3">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    onChange={formik.handleChange}
                    checked={formik.values.terms}
                    className="h-4 w-4 sm:h-5 sm:w-5"
                  />
                  <label
                    htmlFor="terms"
                    className="pl-2 text-gray-600 text-sm sm:text-base"
                  >
                    Accept terms & conditions
                  </label>
                </div>
                {formik.touched.terms && formik.errors.terms && (
                  <p className="text-[#AE4343] text-sm mt-1">
                    {formik.errors.terms}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full mt-4 py-2.5 sm:py-3 bg-[#AE4343] hover:bg-[#AE4343]/90 text-white rounded-lg font-semibold text-sm sm:text-base transition"
                >
                  Create Account
                </button>
              </form>

              <p className="text-center mt-6 text-gray-600 text-sm sm:text-base">
                Already have an account?
                <Link
                  to="/login"
                  className="text-[#AE4343] hover:underline ml-1"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
