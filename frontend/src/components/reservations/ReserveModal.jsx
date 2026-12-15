// Reserve popup: shows ReserveForm first, then the PickupPassConfirmation after success
import React, { useState } from 'react';
import Modal from '../common/Modal';
import ReserveForm from './ReserveForm';
import PickupPassConfirmation from './PickupPassConfirmation';

export default function ReserveModal({
  listing,
  currentUser,
  onClose,
  onConfirmReservation,
  onGoToPickups,
}) {
  const [confirmedPass, setConfirmedPass] = useState(null);

  return (
    <Modal onClose={onClose} labelledBy="reserve-dialog-title">
      {confirmedPass ? (
        <PickupPassConfirmation
          pass={confirmedPass}
          onClose={onClose}
          onGoToPickups={onGoToPickups}
        />
      ) : (
        <ReserveForm
          listing={listing}
          currentUser={currentUser}
          onClose={onClose}
          onConfirmReservation={onConfirmReservation}
          onReserved={setConfirmedPass}
        />
      )}
    </Modal>
  );
}
