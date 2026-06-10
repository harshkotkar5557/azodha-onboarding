import { Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../store";
import { savePaymentInfo, setStep } from "../redux/onboardingActions";

const paymentSchema = Yup.object({
  cardNumber: Yup.string()
    .matches(/^[0-9]{16}$/, "Card number must be 16 digits")
    .required("Card number is required"),

  expiryDate: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/[0-9]{2}$/, "Use MM/YY format")
    .required("Expiry date is required"),

  cvv: Yup.string()
    .matches(/^[0-9]{3}$/, "CVV must be 3 digits")
    .required("CVV is required"),
});

export default function StepPayment() {
  const dispatch = useDispatch();
  const paymentInfo = useSelector((state: RootState) => state.paymentInfo);

  return (
    <Formik
      initialValues={paymentInfo}
      validationSchema={paymentSchema}
      enableReinitialize
      onSubmit={(values) => {
        dispatch(savePaymentInfo(values));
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
        <form onSubmit={handleSubmit} className="form">
          <label>
            Card Number
            <input
              name="cardNumber"
              value={values.cardNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="1234123412341234"
              maxLength={16}
            />
            {touched.cardNumber && errors.cardNumber && (
              <span className="error">{errors.cardNumber}</span>
            )}
          </label>

          <label>
            Expiry Date
            <input
              name="expiryDate"
              value={values.expiryDate}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="MM/YY"
              maxLength={5}
            />
            {touched.expiryDate && errors.expiryDate && (
              <span className="error">{errors.expiryDate}</span>
            )}
          </label>

          <label>
            CVV
            <input
              name="cvv"
              type="password"
              value={values.cvv}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="123"
              maxLength={3}
            />
            {touched.cvv && errors.cvv && (
              <span className="error">{errors.cvv}</span>
            )}
          </label>

          <div className="actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => dispatch(setStep(2))}
            >
              Back
            </button>

            <button type="submit">Next</button>
          </div>
        </form>
      )}
    </Formik>
  );
}
