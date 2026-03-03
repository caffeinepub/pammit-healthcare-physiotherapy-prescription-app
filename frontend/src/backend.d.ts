import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Exercise {
    name: string;
    reps: string;
    sets: string;
    instructions: string;
}
export interface Modality {
    name: string;
    sessionDuration: bigint;
    instructions: string;
    frequencyHz?: bigint;
    intensity?: string;
}
export type Time = bigint;
export interface DetailedPrescription {
    age: bigint;
    date: Time;
    exercises: Array<Exercise>;
    modalities: Array<Modality>;
    numberOfSessions: bigint;
    diagnosis: string;
    summary: string;
    notes: Array<string>;
    patientName: string;
    sessionFrequency: string;
    durationWeeks: bigint;
}
export interface backendInterface {
    generateDetailedPrescription(patientName: string, age: bigint, symptoms: Array<string>, condition: string): Promise<DetailedPrescription>;
    getAllPrescriptions(): Promise<Array<DetailedPrescription>>;
    getPrescriptionHistory(patientName: string): Promise<Array<DetailedPrescription>>;
}
