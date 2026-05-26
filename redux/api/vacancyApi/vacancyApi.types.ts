export interface IAddVacancy {
    title: string;
    description: string;
  }

  export interface IVacancy extends IAddVacancy {
    _id: number;
  }

  export interface IEditVacancy{
    body: Partial<IAddVacancy>;
    id: number;
  }