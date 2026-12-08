import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { carBuildSchema } from "../schemas/buildSchema";
import { createBuildEntry } from "../services/buildsApi";

export default function CarBuildForm({ onBuildCreated }) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(carBuildSchema),
    defaultValues: {
      carModel: "",
      modelYear: 2024,
      ownerEmail: "",
      confirmEmail: "",
      specPackage: "track-spec",
      modNotes: "",
      confirmSpecs: false,
    },
  });

  const mutation = useMutation({
    mutationFn: createBuildEntry,
    onSuccess: (createdBuild) => {
      reset();
      if (onBuildCreated) {
        onBuildCreated(createdBuild);
      }
      queryClient.invalidateQueries({ queryKey: ["garage-builds"] });
    },
  });

  function onValidSubmit(data) {
    mutation.reset();
    mutation.mutate(data);
  }

  function onInvalidSubmit(formErrors) {
    const firstErrorField = Object.keys(formErrors)[0];
    if (firstErrorField) {
      setFocus(firstErrorField);
    }
  }

  const isBusy = isSubmitting || mutation.isPending;

  return (
    <section className="panel" aria-labelledby="build-form-heading">
      <h2 id="build-form-heading">Log Car Build &amp; Specs</h2>

      <form
        onSubmit={handleSubmit(onValidSubmit, onInvalidSubmit)}
        noValidate
      >
        <div className="field">
          <label htmlFor="carModel">Car Make &amp; Model</label>
          <input
            id="carModel"
            type="text"
            aria-invalid={!!errors.carModel}
            aria-describedby={errors.carModel ? "error-carModel" : undefined}
            {...register("carModel")}
          />
          {errors.carModel && (
            <p id="error-carModel" role="alert" className="error-text">
              {errors.carModel.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="modelYear">Model Year</label>
          <input
            id="modelYear"
            type="number"
            aria-invalid={!!errors.modelYear}
            aria-describedby={errors.modelYear ? "error-modelYear" : undefined}
            {...register("modelYear")}
          />
          {errors.modelYear && (
            <p id="error-modelYear" role="alert" className="error-text">
              {errors.modelYear.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="ownerEmail">Builder Email</label>
          <input
            id="ownerEmail"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.ownerEmail}
            aria-describedby={errors.ownerEmail ? "error-ownerEmail" : undefined}
            {...register("ownerEmail")}
          />
          {errors.ownerEmail && (
            <p id="error-ownerEmail" role="alert" className="error-text">
              {errors.ownerEmail.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="confirmEmail">Confirm Builder Email</label>
          <input
            id="confirmEmail"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.confirmEmail}
            aria-describedby={
              errors.confirmEmail ? "error-confirmEmail" : undefined
            }
            {...register("confirmEmail")}
          />
          {errors.confirmEmail && (
            <p id="error-confirmEmail" role="alert" className="error-text">
              {errors.confirmEmail.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="specPackage">Spec Package</label>
          <select
            id="specPackage"
            aria-invalid={!!errors.specPackage}
            aria-describedby={
              errors.specPackage ? "error-specPackage" : undefined
            }
            {...register("specPackage")}
          >
            <option value="stock-daily">Stock Daily</option>
            <option value="track-spec">Track Spec</option>
            <option value="time-attack">Time Attack</option>
          </select>
          {errors.specPackage && (
            <p id="error-specPackage" role="alert" className="error-text">
              {errors.specPackage.message}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="modNotes">Modifications &amp; Setup Notes</label>
          <textarea
            id="modNotes"
            rows="3"
            aria-invalid={!!errors.modNotes}
            aria-describedby={errors.modNotes ? "error-modNotes" : undefined}
            {...register("modNotes")}
          />
          {errors.modNotes && (
            <p id="error-modNotes" role="alert" className="error-text">
              {errors.modNotes.message}
            </p>
          )}
        </div>

        <div className="checkbox-row">
          <input
            id="confirmSpecs"
            type="checkbox"
            aria-invalid={!!errors.confirmSpecs}
            aria-describedby={
              errors.confirmSpecs ? "error-confirmSpecs" : undefined
            }
            {...register("confirmSpecs")}
          />
          <div>
            <label htmlFor="confirmSpecs">
              I confirm these vehicle specifications are accurate
            </label>
            {errors.confirmSpecs && (
              <p id="error-confirmSpecs" role="alert" className="error-text">
                {errors.confirmSpecs.message}
              </p>
            )}
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={isBusy}>
          {isBusy ? "Saving car build..." : "Save Car Build"}
        </button>

        {mutation.isError && (
          <div role="alert" className="status-banner status-error">
            {mutation.error.message}
          </div>
        )}

        {mutation.isSuccess && (
          <div role="status" className="status-banner status-success">
            Car build saved and garage feed updated.
          </div>
        )}
      </form>
    </section>
  );
}