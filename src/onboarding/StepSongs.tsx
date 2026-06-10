import { FieldArray, Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../store";
import { saveSongs, setStep } from "../redux/onboardingActions";

const songsSchema = Yup.object({
  songs: Yup.array()
    .of(Yup.string().required("Song name is required"))
    .min(1, "Add at least one song"),
});

export default function StepSongs() {
  const dispatch = useDispatch();
  const songs = useSelector((state: RootState) => state.songs);

  return (
    <Formik
      initialValues={{ songs }}
      validationSchema={songsSchema}
      enableReinitialize
      onSubmit={(values) => {
        const cleanSongs = values.songs
          .map((song) => song.trim())
          .filter(Boolean);

        dispatch(saveSongs(cleanSongs));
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
          <FieldArray name="songs">
            {({ push, remove }) => (
              <>
                {values.songs.map((song, index) => {
                  const songError =
                    Array.isArray(errors.songs) && errors.songs[index];

                  const songTouched =
                    Array.isArray(touched.songs) && touched.songs[index];

                  return (
                    <div key={index} className="song-row">
                      <label>
                        Favorite Song {index + 1}
                        <input
                          name={`songs.${index}`}
                          value={song}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Enter song name"
                        />
                        {songTouched && songError && (
                          <span className="error">{songError}</span>
                        )}
                      </label>

                      {values.songs.length > 1 && (
                        <button
                          type="button"
                          className="secondary-button"
                          onClick={() => remove(index)}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  );
                })}

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => push("")}
                >
                  Add Song
                </button>
              </>
            )}
          </FieldArray>

          <div className="actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => dispatch(setStep(1))}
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
