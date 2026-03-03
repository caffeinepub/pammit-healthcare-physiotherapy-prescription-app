import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Migration "migration";

(with migration = Migration.run)
actor {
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

  let prescriptionHistory = Map.empty<Text, DetailedPrescription>();

  func generatePrescriptionKey(patientName : Text, date : Time.Time) : Text {
    patientName # "_" # date.toText();
  };

  func selectConditionProtocol(condition : Text) : ?{
    diagnosis : Text;
    summary : Text;
    exercises : [Exercise];
    modalities : [Modality];
    numberOfSessions : Nat;
    sessionFrequency : Text;
    durationWeeks : Nat;
    notes : [Text];
  } {
    switch (condition.toLower()) {
      case ("low back pain") {
        ?{
          diagnosis = "Mechanical low back pain (LBP)";
          summary = "Focus on pain relief, mobility restoration, strengthening, and ergonomic education";
          exercises = [
            {
              name = "Bridging exercises";
              sets = "3 sets";
              reps = "15 reps";
              instructions = "Lift hips while keeping shoulders on the floor to engage core and back muscles";
            },
            {
              name = "Bird dog";
              sets = "3 sets";
              reps = "10 reps per side";
              instructions = "From hands and knees position, extend opposite arm and leg while maintaining balance";
            },
            {
              name = "Lateral pelvic tilts";
              sets = "3 sets";
              reps = "20 reps";
              instructions = "Contract abdominal muscles to tilt pelvis upward, relaxing the lower back";
            },
          ];
          modalities = [
            {
              name = "TENS";
              sessionDuration = 20;
              frequencyHz = ?80;
              intensity = null;
              instructions = "Place electrodes on lower back, use settings 80 Hz for 20 mins";
            },
            {
              name = "Ultrasound Therapy";
              sessionDuration = 5;
              frequencyHz = null;
              intensity = ?("1 MHz, 1.5 W/cm²");
              instructions = "Apply ultrasound to lumbar paraspinals";
            },
          ];
          numberOfSessions = 15;
          sessionFrequency = "2-3 times per week";
          durationWeeks = 5;
          notes = [
            "Encourage regular walking and stretching",
            "Educate on proper sitting and lifting techniques"
          ];
        };
      };
      case ("neck pain") {
        ?{
          diagnosis = "Cervical spine pain with myofascial dysfunction";
          summary = "Pain relief, range of motion restoration, posture correction";
          exercises = [
            {
              name = "Chin tucks (cervical retraction)";
              sets = "3 sets";
              reps = "15 reps";
              instructions = "Gently retract chin, creating double-chin effect, hold for 5 seconds";
            },
            {
              name = "Scapular retractions";
              sets = "3 sets";
              reps = "20 reps";
              instructions = "Pull shoulder blades together to improve upper back support";
            },
            {
              name = "Side bending stretches";
              sets = "3 sets";
              reps = "15 reps each side";
              instructions = "Tilt head toward each shoulder, holding gentle stretch";
            },
          ];
          modalities = [
            {
              name = "TENS";
              sessionDuration = 20;
              frequencyHz = ?100;
              intensity = null;
              instructions = "Apply to trapezius and cervical area for muscle relaxation";
            },
            {
              name = "Moist Heat Therapy";
              sessionDuration = 15;
              frequencyHz = null;
              intensity = null;
              instructions = "Apply warm pack to neck muscles";
            },
          ];
          numberOfSessions = 12;
          sessionFrequency = "2-3 times per week";
          durationWeeks = 4;
          notes = [
            "Promote ergonomic modifications for computer use and sleep",
            "Instruct on posture correction and avoidance of sustained flexion"
          ];
        };
      };
      case ("knee osteoarthritis") {
        ?{
          diagnosis = "Knee osteoarthritis with reduced mobility";
          summary = "Joint flexibility, strength, and pain relief";
          exercises = [
            {
              name = "Knee extension strengthening";
              sets = "3 sets";
              reps = "15 reps";
              instructions = "Straighten knee from seated position, add ankle weights as tolerated";
            },
            {
              name = "Standing squats (partial range)";
              sets = "3 sets";
              reps = "12 reps";
              instructions = "Descend into shallow squat while keeping back straight";
            },
            {
              name = "Heel slides";
              sets = "2 sets";
              reps = "15 reps";
              instructions = "Slide heel toward buttocks while lying down to increase knee flexion";
            },
          ];
          modalities = [
            {
              name = "Hot Packs";
              sessionDuration = 20;
              frequencyHz = null;
              intensity = null;
              instructions = "Apply heat to knee before exercising";
            },
            {
              name = "TENS";
              sessionDuration = 15;
              frequencyHz = ?80;
              intensity = null;
              instructions = "Apply stimulation around knee for pain reduction";
            },
          ];
          numberOfSessions = 16;
          sessionFrequency = "2 times per week";
          durationWeeks = 8;
          notes = [
            "Encourage regular walking, stationary cycling",
            "Instruct on proper footwear and weight management"
          ];
        };
      };
      // Add more conditions here
      case ("shoulder impingement") {
        ?{
          diagnosis = "Rotator cuff impingement syndrome";
          summary = "Pain reduction, increase range of motion, strengthen shoulder stabilizers";
          exercises = [
            {
              name = "Pendulum exercises";
              sets = "3 sets";
              reps = "15 reps";
              instructions = "Allow arm to swing gently in small circles while leaning forward";
            },
            {
              name = "External rotation strengthening";
              sets = "3 sets";
              reps = "12 reps";
              instructions = "Use resistance band to rotate arm outward";
            },
            {
              name = "Sleeper stretch";
              sets = "2 sets";
              reps = "Hold 30 seconds";
              instructions = "Gently stretch shoulder inwards while lying on side";
            },
          ];
          modalities = [
            {
              name = "Ultrasound Therapy";
              sessionDuration = 7;
              frequencyHz = null;
              intensity = ?("1-3 MHz, 1.0 W/cm²");
              instructions = "Apply ultrasound to shoulder capsule";
            },
            {
              name = "Ice Packs";
              sessionDuration = 15;
              frequencyHz = null;
              intensity = null;
              instructions = "Apply ice for inflammation after exercise";
            },
          ];
          numberOfSessions = 18;
          sessionFrequency = "2-3 times per week";
          durationWeeks = 6;
          notes = [
            "Educate on avoiding overhead activities during acute phase",
            "Reinforce exercise compliance for long-term improvement"
          ];
        };
      };
      // Add additional conditions and mappings as needed
      case (_) { null };
    };
  };

  func addSymptomBasedModality(symptom : Text) : ?Modality {
    switch (symptom.toLower()) {
      case ("muscle spasms") {
        ?{
          name = "Muscle Relaxation Therapy";
          sessionDuration = 15;
          frequencyHz = null;
          intensity = null;
          instructions = "Utilize massage, stretching, and TENS for muscle relaxation";
        };
      };
      case ("swelling") {
        ?{
          name = "Cold Compression Therapy";
          sessionDuration = 20;
          frequencyHz = null;
          intensity = null;
          instructions = "Apply continuous cold and compression to inflamed area";
        };
      };
      case ("limited mobility") {
        ?{
          name = "Joint Mobilization";
          sessionDuration = 10;
          frequencyHz = null;
          intensity = null;
          instructions = "Manual therapy to improve joint movement";
        };
      };
      // Add more symptom-modality mappings
      case (_) { null };
    };
  };

  public shared ({ caller }) func generateDetailedPrescription(patientName : Text, age : Nat, symptoms : [Text], condition : Text) : async DetailedPrescription {
    let conditionProtocol = switch (selectConditionProtocol(condition)) {
      case (null) { Runtime.trap("No protocol found for condition " # condition) };
      case (?protocol) { protocol };
    };

    let additionalModalities = symptoms.map(
      func(symptom) { addSymptomBasedModality(symptom) }
    ).filter(
      func(m) { m != null }
    ).map(
      func(x) {
        switch (x) {
          case (null) { {
            name = "General Physical Therapy";
            sessionDuration = 15;
            frequencyHz = null;
            intensity = null;
            instructions = "General advice for physical well-being";
          } };
          case (?v) { v };
        };
      }
    );

    let finalModalities = conditionProtocol.modalities.concat(additionalModalities);

    let detailedPrescription : DetailedPrescription = {
      patientName;
      age;
      date = Time.now();
      diagnosis = conditionProtocol.diagnosis;
      summary = conditionProtocol.summary;
      exercises = conditionProtocol.exercises;
      modalities = finalModalities;
      numberOfSessions = conditionProtocol.numberOfSessions;
      sessionFrequency = conditionProtocol.sessionFrequency;
      durationWeeks = conditionProtocol.durationWeeks;
      notes = conditionProtocol.notes;
    };

    let key = generatePrescriptionKey(patientName, detailedPrescription.date);
    prescriptionHistory.add(key, detailedPrescription);

    detailedPrescription;
  };

  public query ({ caller }) func getPrescriptionHistory(patientName : Text) : async [DetailedPrescription] {
    prescriptionHistory.values().toArray().filter(
      func(p) { p.patientName == patientName }
    );
  };

  public query ({ caller }) func getAllPrescriptions() : async [DetailedPrescription] {
    prescriptionHistory.values().toArray();
  };
};
