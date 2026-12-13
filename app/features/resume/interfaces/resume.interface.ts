export type ExperienceDetail = {
  task: string;
};

export interface IExperienceData {
  company: string;
  duration: string;
  detail: ExperienceDetail[];
}

export interface IExperience {
  title: string;
  data: IExperienceData[];
}

export interface IEducation {
  title: string;
  university: string;
  duration: string;
  degree: string;
}
