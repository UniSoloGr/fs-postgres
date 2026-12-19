CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  author text,
  url text NOT NULL,
  title text NOT NULL,
  likes integer DEFAULT 0
);

insert into blogs (author, url, title) 
values ('Douglas Adams', 'https://www.goodreads.com/book/show/11.The_Hitchhiker_s_Guide_to_the_Galaxy', 'The Hitchhiker''s Guide to the Galaxy');

insert into blogs (author, url, title) 
values ('J.R.R. Tolkien', 'https://www.goodreads.com/book/show/5907.The_Hobbit_or_There_and_Back_Again?ref=rae_1', 'The Hobbit, or There and Back Again');

