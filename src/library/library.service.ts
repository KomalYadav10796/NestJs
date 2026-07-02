import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Library } from './schemas/library.schema';
import { Book } from './schemas/book.schema';
import { Model } from 'mongoose';

@Injectable()
export class LibraryService {
    constructor(
        @InjectModel(Library.name) private libraryModel: Model<Library>,
        @InjectModel(Book.name) private bookModel: Model<Book>
    ) {}

    async createLibrary(library: any): Promise<Library> {
        console.log('Creating library with data:', JSON.stringify(library, null, 2));
        
        // Create books first if provided
        let bookIds: any[] = [];
        if (library.books && library.books.length > 0) {
            for (const bookData of library.books) {
                const book = new this.bookModel(bookData);
                const savedBook = await book.save();
                bookIds.push(savedBook._id);
            }
        }
        
        // Create library with book references
        const newLibrary = new this.libraryModel({
            name: library.name,
            books: bookIds
        });
        return newLibrary.save();
    }

    async getLibraries(): Promise<Library[]> {
        return this.libraryModel.find().populate('books').exec();
    }
}
