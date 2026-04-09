package com.example.backend.service.impl;

import com.example.backend.dto.ContactDto;
import com.example.backend.model.Contact;
import com.example.backend.repository.ContactRepository;
import com.example.backend.service.ContactService;
import org.springframework.stereotype.Service;

@Service
public class ContactServiceImpl implements ContactService {
    private ContactRepository contactRepository;
    public ContactServiceImpl(ContactRepository contactRepository){
        this.contactRepository=contactRepository;
    }
    @Override
    public Contact saveContact(ContactDto contactDto) {
        Contact contact = new Contact();
        contact.setName(contactDto.getName());
        contact.setEmail(contactDto.getEmail());
        contact.setContactNumber(contactDto.getContactNumber());
        contact.setPurpose(contactDto.getPurpose());
        contact.setDescription(contactDto.getDescription());
        return contactRepository.save(contact);
    }
}
