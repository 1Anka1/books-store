import {
  FigmaLogoIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react';
import * as SC from './Footer.styled';
import { Container } from '../shared/ui/Container/Container.styled';

export const Footer = () => {
  return (
    <SC.Footer>
      <SC.FooterFrame src="/image/vector.png" alt="Vector" />
      <Container>
        <SC.Center>
          <SC.FooterTopLine />
          <SC.FooterContent>
            <span>BookStore Project</span>
            <span>by Anna Kasianenko</span>
          </SC.FooterContent>
          <SC.List>
            <SC.ListItems>
              <LinkedinLogoIcon color="grey" size={23} />
            </SC.ListItems>
            <SC.ListItems>
              <GithubLogoIcon color="grey" size={23} />
            </SC.ListItems>
            <SC.ListItems>
              <FigmaLogoIcon color="grey" size={23} />
            </SC.ListItems>
          </SC.List>
        </SC.Center>
      </Container>
    </SC.Footer>
  );
};
