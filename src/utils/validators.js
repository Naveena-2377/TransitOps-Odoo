// Core business rule validators (Section 4 of the problem statement)

/** Cargo weight must not exceed vehicle's max load capacity */
export function isCargoWithinCapacity(cargoWeight, maxLoadCapacity) {
  return Number(cargoWeight) <= Number(maxLoadCapacity);
}

/** Driver license must not be expired */
export function isLicenseValid(licenseExpiryDate) {
  if (!licenseExpiryDate) return false;
  return new Date(licenseExpiryDate) >= new Date();
}

/** Vehicle registration number format check (basic non-empty + uniqueness is DB-enforced) */
export function isValidRegNumber(regNumber) {
  return typeof regNumber === 'string' && regNumber.trim().length >= 4;
}

/** Only vehicles in Available status can be assigned to a new trip */
export function isVehicleAssignable(vehicleStatus) {
  return vehicleStatus === 'Available';
}

/** Only drivers who are Available, not Suspended, and have a valid license can be assigned */
export function isDriverAssignable(driver) {
  return driver.status === 'Available' && isLicenseValid(driver.license_expiry_date);
}
