export interface IAddRecruting {
 name: string,
  phoneNumber: string,
  email: string,
  // socialNetworks: string[],
  linkedin: string,
  telegram: string,
  djinni: string,
  dou: string,
  photo: string,
  _id:number,
}

  export interface IRecruting extends IAddRecruting {
    _id: number;
  }

  export interface IEditRecruting{
    body: FormData;
    id: number;
  }