import React, { useState, useCallback } from 'react';

import { CloseButton, Dialog, Portal } from '@chakra-ui/react';

import { GiCardExchange } from 'react-icons/gi';
import { BsArrowRight, BsArrowBarLeft } from 'react-icons/bs';
import { MdAdd, MdRemove } from 'react-icons/md';
import { SiCodesandbox } from 'react-icons/si';

import { useI18N } from 'i18n';

import Image from 'components/Image';

import { Container, ChangeCardButton, ModalContainer } from './styles';

export interface CardProps {
  index: number;
  id: number;
  type: string;
  moveCard: (actualIndex: number, newIndex: number) => void;
  moveCardToStart: (cardIndex: number) => void;
}

const Card: React.FC<CardProps> = ({ type, moveCard, moveCardToStart, index }) => {
  const { locale } = useI18N();

  const [tokens, setTokens] = useState(0);

  const [modal, setModal] = useState<boolean>(false);

  const [cardLevel, setCardLevel] = useState<number>(1);

  const getNewLevel = useCallback((level: number): number => {
    let newLevel = level + 1;
    if (newLevel > 4) newLevel = 1;
    return newLevel;
  }, []);

  return (
    <Container>
      <button type="button" onClick={() => setModal(true)}>
        <Image
          src={`/cards/${locale}/${type}-${cardLevel}.jpg`}
          width={538}
          height={837}
          alt="Card"
        />
      </button>

      <nav>
        <ChangeCardButton
          type="button"
          onClick={() => moveCardToStart(index)}
          disabled={index === 0}
          style={{
            opacity: index !== 0 ? 1 : 0,
          }}
        >
          <BsArrowBarLeft size={30} />
        </ChangeCardButton>

        <ChangeCardButton
          type="button"
          onClick={() => {
            setCardLevel((oldState) => {
              return getNewLevel(oldState);
            });
          }}
        >
          <GiCardExchange size={30} />
        </ChangeCardButton>

        <ChangeCardButton
          type="button"
          onClick={() => moveCard(index, index + 1)}
          disabled={index === 4}
          style={{
            opacity: index !== 4 ? 1 : 0,
          }}
        >
          <BsArrowRight size={30} />
        </ChangeCardButton>
      </nav>

      <nav>
        <ChangeCardButton
          type="button"
          onClick={() => {
            const newTokens = tokens - 1;
            setTokens(newTokens > 0 ? newTokens : 0);
          }}
        >
          <MdRemove />
        </ChangeCardButton>
        <h5>
          <SiCodesandbox />
          <span>{tokens}</span>
        </h5>
        <ChangeCardButton
          type="button"
          onClick={() => {
            setTokens(tokens + 1);
          }}
        >
          <MdAdd />
        </ChangeCardButton>
      </nav>

      <Dialog.Root open={modal} onOpenChange={(e) => setModal(e.open)}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <ModalContainer>
                <Dialog.CloseTrigger asChild>
                  <CloseButton
                    size="sm"
                    bg="white"
                    _hover={{ bg: 'white' }}
                    top="-20px"
                    insetEnd="-20px"
                  />
                </Dialog.CloseTrigger>
                <img src={`/cards/${locale}/${type}-${cardLevel}.jpg`} alt="Card" />
              </ModalContainer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Container>
  );
};

export default Card;
