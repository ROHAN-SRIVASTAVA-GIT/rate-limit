package com.example.backend.service;

import com.example.backend.dto.ContactDto;
import com.example.backend.model.Contact;

public interface ContactService {
    Contact saveContact(ContactDto contactDto);
}
