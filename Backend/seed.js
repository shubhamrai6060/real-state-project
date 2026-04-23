import { dbConnect } from './config/db.js';
import mongoose from 'mongoose';
import { userModel, propertyModel, ContactModel, buyerModel } from './model/table.js';

async function seed() {
  try {
    // reuse your existing DB connect (it logs on success)
    await dbConnect();

    // clear existing data (optional)
    await Promise.all([
      userModel.deleteMany({}),
      propertyModel.deleteMany({}),
      ContactModel.deleteMany({}),
      buyerModel.deleteMany({}),
    ]);

    const users = await userModel.insertMany([
      { name: 'Alice', email: 'alice@example.com', password: 'pass123', contact: '111-1111', address: '123 A St', profile: 'alice.jpg' },
      { name: 'Bob', email: 'bob@example.com', password: 'pass123', contact: '222-2222', address: '456 B Ave', profile: 'bob.jpg' },
      { name: 'Carol', email: 'carol@example.com', password: 'pass123', contact: '333-3333', address: '789 C Rd', profile: 'carol.jpg' }
    ]);

    const properties = await propertyModel.insertMany([
      { title: 'Cozy 1BHK', price: '25000', area: '600 sqft', description: 'Nice 1BHK close to market', location: 'Downtown', pic: 'propertie1.jpg' },
      { title: 'Luxury Villa', price: '250000', area: '4000 sqft', description: 'Spacious villa with pool', location: 'Uptown', pic: 'propertie2.jpg' },
      { title: 'Studio Apt', price: '15000', area: '350 sqft', description: 'Central studio near transport', location: 'Midtown', pic: 'propertie3.jpg' },
      { title: 'Family Home', price: '75000', area: '1800 sqft', description: '4BHK family home', location: 'Suburb', pic: 'propertie4.jpg' },
      { title: 'Office Space', price: '120000', area: '5000 sqft', description: 'Ground+floor commercial', location: 'Business Park', pic: 'properties5.jpg' },
      { title: 'Beach House', price: '350000', area: '3000 sqft', description: 'Sea-facing property', location: 'Seaside', pic: 'properties6.jpg' },
      { title: 'Mountain Cabin', price: '55000', area: '900 sqft', description: 'Cozy cabin in hills', location: 'Highlands', pic: 'propertie7.jpg' },
      { title: 'Penthouse Suite', price: '450000', area: '2500 sqft', description: 'Top-floor city views', location: 'City Center', pic: 'propertie9.jpg' },
      { title: 'Country Cottage', price: '42000', area: '1100 sqft', description: 'Charming countryside cottage', location: 'Countryside', pic: 'propertie10.jpg' },
      { title: 'Lakefront Bungalow', price: '280000', area: '2000 sqft', description: 'Private lake access', location: 'Lakeside', pic: 'propertie11.jpg' },
      { title: 'Downtown Loft', price: '90000', area: '1200 sqft', description: 'Open-plan loft near nightlife', location: 'Downtown', pic: 'propertie12.jpg' },
      { title: 'Retail Shop', price: '95000', area: '800 sqft', description: 'High footfall retail unit', location: 'Market Street', pic: 'propertie13.jpg' },
      { title: 'Garden Apartment', price: '60000', area: '1300 sqft', description: 'Ground-floor apartment with garden', location: 'Green District', pic: 'propertie13.jpg' },
      { title: 'Duplex Townhouse', price: '160000', area: '2200 sqft', description: 'Modern townhouse with garage', location: 'New Town', pic: 'propertie14.jpg' }
    ]);

    const contacts = await ContactModel.insertMany([
      { name: 'Visitor One', email: 'v1@site.com', phone: '999-0001', message: 'Interested in Cozy 1BHK' },
      { name: 'Visitor Two', email: 'v2@site.com', phone: '999-0002', message: 'Send more pics' }
    ]);

    const buyers = await buyerModel.insertMany([
      { userId: users[0]._id.toString(), propertyId: properties[0]._id.toString() },
      { userId: users[1]._id.toString(), propertyId: properties[1]._id.toString() }
    ]);

    console.log('✅ Seed complete:', {
      users: users.length,
      properties: properties.length,
      contacts: contacts.length,
      buyers: buyers.length,
    });

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
