import type { Gender } from "../../../shared/enums/Gender";   // Asegúrate de tener este enum si lo necesitas
import type { DocumentType } from "../../../shared/enums/DocumentType";  // Igual que arriba

export class User {
  constructor(
    public readonly id: number,
    public readonly accountID: number,
    public lastname: string,
    public name: string,
    public documentType: DocumentType,
    public documentID: string,
    public phoneNumber?: string,
    public birthDate?: Date,
    public gender?: Gender,
    public address?: string,
    public profilePictureURL?: string,
  ) {}

  updatePhoneNumber(newPhone: string) {
    this.phoneNumber = newPhone;
  }

  updateAddress(newAddress: string) {
    this.address = newAddress;
  }

  updateProfilePicture(newURL: string) {
    this.profilePictureURL = newURL;
  }
}