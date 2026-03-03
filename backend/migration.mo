import Map "mo:core/Map";
import Time "mo:core/Time";

module {
  type OldPrescription = {
    patientName : Text;
    date : Time.Time;
    diagnosis : Text;
    treatmentPlan : Text;
    modalities : [Text];
    numberOfSessions : Nat;
    sessionFrequency : Text;
    durationWeeks : Nat;
  };

  type Exercise = {
    name : Text;
    sets : Text;
    reps : Text;
    instructions : Text;
  };

  type Modality = {
    name : Text;
    sessionDuration : Nat;
    frequencyHz : ?Nat;
    intensity : ?Text;
    instructions : Text;
  };

  type DetailedPrescription = {
    patientName : Text;
    age : Nat;
    date : Time.Time;
    diagnosis : Text;
    summary : Text;
    exercises : [Exercise];
    modalities : [Modality];
    numberOfSessions : Nat;
    sessionFrequency : Text;
    durationWeeks : Nat;
    notes : [Text];
  };

  type OldActor = {
    prescriptionHistory : Map.Map<Text, OldPrescription>;
  };

  type NewActor = {
    prescriptionHistory : Map.Map<Text, DetailedPrescription>;
  };

  public func run(old : OldActor) : NewActor {
    let newPrescriptionHistory = old.prescriptionHistory.map<Text, OldPrescription, DetailedPrescription>(
      func(_key, oldPrescription) {
        {
          patientName = oldPrescription.patientName;
          age = 0; // Default value for previous data
          date = oldPrescription.date;
          diagnosis = oldPrescription.diagnosis;
          summary = "Standard Treatment Plan";
          exercises = [];
          modalities = [];
          numberOfSessions = oldPrescription.numberOfSessions;
          sessionFrequency = oldPrescription.sessionFrequency;
          durationWeeks = oldPrescription.durationWeeks;
          notes = [];
        };
      }
    );
    { prescriptionHistory = newPrescriptionHistory };
  };
};
