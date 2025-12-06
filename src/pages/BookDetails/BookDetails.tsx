import { useCallback, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDataAPI } from '../../hooks/useDataAPI';
import { getBooksBySearch } from '../../api/booksBySearch';
import { Section } from '../../components/shared/ui/Container/Container.styled';
import { Container } from '../../components/shared/ui/Container/Container';
import * as SC from './BookDetails.styled';
import { FavouriteButton } from '../../components/shared/ui/FavouriteButton/FavouriteButton';
import { BasketButton } from '../../components/shared/ui/BasketButton/BasketButton';
import { MinusCircleIcon, PlusCircleIcon } from '@phosphor-icons/react';

export const BookDetails = () => {
  const [count, setCount] = useState(0);
  const { query } = useParams();

  const getAllBooksBySearch = useCallback(getBooksBySearch, []);
  const { results } = useDataAPI(getAllBooksBySearch, query);

  const LoremDescription =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.';

  const changeValue = (action: string) => {
    setCount((prev) => {
      switch (action) {
        case 'increment':
          return prev + 1;

        case 'decrement':
          return prev > 0 ? prev - 1 : 0;

        default:
          return prev;
      }
    });
  };

  return (
    <Section>
      <Container>
        {results.map(
          ({ _id, book_image, title, author, description, price }) => (
            <SC.BookDetailsWrapper key={_id}>
              <SC.Image src={book_image} alt="Book Cover" />
              <SC.ContentWrapper>
                <SC.TitleWrapper>
                  <SC.Title>{title}</SC.Title>
                  <FavouriteButton
                    id={_id}
                    title={title}
                    book_image={book_image}
                    description={description}
                    price={price}
                  />
                </SC.TitleWrapper>
                <SC.DashedWrapper>Author(a): {author}</SC.DashedWrapper>
                <SC.DashedWrapper>
                  {description === 'No description'
                    ? LoremDescription
                    : description}
                </SC.DashedWrapper>

                <SC.CountWrapper>
                  <SC.Price>${price},00</SC.Price>

                  <SC.CountWrapper>
                    <SC.CountButton onClick={() => changeValue('increment')}>
                      <PlusCircleIcon size={25} color="#878282" />
                    </SC.CountButton>

                    <SC.CountBox>
                      {count.toString().padStart(2, '0')}
                    </SC.CountBox>

                    <SC.CountButton onClick={() => changeValue('decrement')}>
                      <MinusCircleIcon size={25} color="#878282" />
                    </SC.CountButton>
                  </SC.CountWrapper>
                </SC.CountWrapper>

                <SC.FlexWrapper>
                  <BasketButton
                    id={_id}
                    title={title}
                    book_image={book_image}
                    description={description}
                    price={price}
                    count={count}
                  />
                  <SC.BuyNowButton type="button"> Buy Now</SC.BuyNowButton>
                </SC.FlexWrapper>
                {count}
              </SC.ContentWrapper>
            </SC.BookDetailsWrapper>
          )
        )}
      </Container>
    </Section>
  );
};
