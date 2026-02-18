create database if not exists library_db;

use library_db;

create table books(
    id int auto_increment primary key,
    category varchar(255) not null,
    title varchar(255) not null
);

insert into books (category, title) values
('horror', 'Dracula'),
('horror', 'Frankenstein'),
('fantasy', 'Harry Potter'),
('romantic', 'Pride and Prejudice'),
('action', 'The Avengers');