import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";

import type { RootState } from "../store";
import { savePersonalProfile } from "../redux/onboardingActions";

const profileSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  age: Yup.string().required("Age is required"),
  email: Yup.string().email("Enter valid email").required("Email is required"),
  profilePicture: Yup.string().required("Profile picture is required"),
});

export default function StepPersonalProfile() {
  const dispatch = useDispatch();

  const personalProfile = useSelector(
    (state: RootState) => state.personalProfile,
  );

  return (
    <Formik
      initialValues={personalProfile}
      validationSchema={profileSchema}
      enableReinitialize
      onSubmit={(values) => {
        dispatch(savePersonalProfile(values));
      }}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        setFieldValue,
      }) => (
        <form onSubmit={handleSubmit} className="form">
          <label>
            Name
            <input
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your name"
            />
            {touched.name && errors.name && (
              <span className="error">{errors.name}</span>
            )}
          </label>

          <label>
            Age
            <input
              name="age"
              type="number"
              value={values.age}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your age"
            />
            {touched.age && errors.age && (
              <span className="error">{errors.age}</span>
            )}
          </label>

          <label>
            Email
            <input
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your email"
            />
            {touched.email && errors.email && (
              <span className="error">{errors.email}</span>
            )}
          </label>

          <label>
            Profile Picture
            <input
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];

                if (!file) return;

                const reader = new FileReader();

                reader.onload = () => {
                  setFieldValue("profilePicture", reader.result);
                };

                reader.readAsDataURL(file);
              }}
            />
            {touched.profilePicture && errors.profilePicture && (
              <span className="error">{errors.profilePicture}</span>
            )}
          </label>

          {values.profilePicture && (
            <img
              src={values.profilePicture}
              alt="Profile preview"
              className="profile-preview"
            />
          )}

          <div className="actions single-action">
            <button type="submit">Next</button>
          </div>
        </form>
      )}
    </Formik>
  );
}
