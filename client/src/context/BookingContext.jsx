import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingDraft, setBookingDraft] = useState({
    destinationId: '',
    travelDate: '',
    returnDate: '',
    travelersCount: 1,
    cabinClass: 'Standard Comfort',
    roomTier: 'Standard Luxury Suite',
    addons: [],
    promoCode: '',
    specialRequests: ''
  });

  const [guestModalOpen, setGuestModalOpen] = useState(false);
  const [pendingRedirectUrl, setPendingRedirectUrl] = useState(null);

  const initBooking = (destination, customFields = {}) => {
    setSelectedDestination(destination);
    // Default dates: 2 weeks ahead for 7 days
    const depDate = new Date();
    depDate.setDate(depDate.getDate() + 14);
    const retDate = new Date();
    retDate.setDate(retDate.getDate() + 21);

    setBookingDraft({
      destinationId: destination.id,
      travelDate: depDate.toISOString().split('T')[0],
      returnDate: retDate.toISOString().split('T')[0],
      travelersCount: 1,
      cabinClass: 'Standard Comfort',
      roomTier: 'Standard Luxury Suite',
      addons: ['VIP Airport Pickup'],
      promoCode: '',
      specialRequests: '',
      ...customFields
    });
  };

  const updateDraft = (fields) => {
    setBookingDraft(prev => ({ ...prev, ...fields }));
  };

  const resetDraft = () => {
    setSelectedDestination(null);
    setBookingDraft({
      destinationId: '',
      travelDate: '',
      returnDate: '',
      travelersCount: 1,
      cabinClass: 'Standard Comfort',
      roomTier: 'Standard Luxury Suite',
      addons: [],
      promoCode: '',
      specialRequests: ''
    });
  };

  const openGuestPrompt = (intendedPath = '/reservation') => {
    setPendingRedirectUrl(intendedPath);
    setGuestModalOpen(true);
  };

  const closeGuestPrompt = () => {
    setGuestModalOpen(false);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedDestination,
        setSelectedDestination,
        bookingDraft,
        updateDraft,
        initBooking,
        resetDraft,
        guestModalOpen,
        openGuestPrompt,
        closeGuestPrompt,
        pendingRedirectUrl,
        setPendingRedirectUrl
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);

