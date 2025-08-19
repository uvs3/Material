import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { FaQuestionCircle, FaRobot, FaSpinner, FaExclamationTriangle } from 'react-icons/fa';

const PageContainer = styled.div`
  min-height: calc(100vh - 140px);
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  padding: 40px 20px;
`;

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled.h1`
  font-size: 36px;
  font-weight: 700;
  color: #1a365d;
  margin-bottom: 15px;
`;

const Subtitle = styled.p`
  font-size: 18px;
  color: #4a5568;
  line-height: 1.6;
`;

const ConsultationCard = styled.div`
  background: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const ChatContainer = styled.div`
  height: 500px;
  overflow-y: auto;
  padding: 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #e2e8f0;
`;

const Message = styled.div`
  display: flex;
  margin-bottom: 20px;
  align-items: flex-start;
  
  ${props => props.isUser && `
    flex-direction: row-reverse;
    
    .message-content {
      background: #667eea;
      color: white;
      margin-left: 0;
      margin-right: 15px;
    }
  `}
`;

const MessageIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
  
  ${props => props.isUser ? `
    background: #667eea;
    color: white;
  ` : `
    background: #e2e8f0;
    color: #4a5568;
  `}
`;

const MessageContent = styled.div`
  background: white;
  padding: 15px;
  border-radius: 12px;
  margin-left: 15px;
  max-width: 70%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  
  .timestamp {
    font-size: 12px;
    color: #a0aec0;
    margin-top: 8px;
  }
  
  .disclaimer {
    background: #fff5cd;
    border: 1px solid #f6e05e;
    border-radius: 8px;
    padding: 10px;
    margin-top: 15px;
    font-size: 14px;
    color: #744210;
  }
`;

const MessageText = styled.div`
  line-height: 1.6;
  white-space: pre-wrap;
  
  strong {
    font-weight: 600;
  }
  
  ul, ol {
    margin: 10px 0;
    padding-left: 20px;
  }
  
  li {
    margin-bottom: 5px;
  }
`;

const InputContainer = styled.div`
  padding: 20px;
  background: white;
`;

const InputForm = styled.form`
  display: flex;
  gap: 10px;
`;

const QuestionInput = styled.textarea`
  flex: 1;
  padding: 15px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
  min-height: 60px;
  max-height: 120px;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
  
  &::placeholder {
    color: #a0aec0;
  }
`;

const SubmitButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 15px 25px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  
  &:hover:not(:disabled) {
    background: #5a67d8;
    transform: translateY(-1px);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  color: #667eea;
  
  svg {
    animation: spin 1s linear infinite;
    margin-right: 10px;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const SuggestedQuestions = styled.div`
  margin-top: 20px;
`;

const SuggestedTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #1a365d;
  margin-bottom: 10px;
`;

const QuestionButton = styled.button`
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  padding: 10px 15px;
  border-radius: 20px;
  margin: 5px 5px 5px 0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: #edf2f7;
    border-color: #cbd5e0;
  }
`;

const WelcomeMessage = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #4a5568;
  
  h3 {
    color: #1a365d;
    margin-bottom: 15px;
    font-size: 20px;
  }
  
  p {
    line-height: 1.6;
    margin-bottom: 20px;
  }
`;

function ConsultationPage() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const suggestedQuestions = [
    "Какие условия нужны для банкротства?",
    "Сколько стоит процедура банкротства?",
    "Какие документы нужно собрать?",
    "Какие последствия банкротства?",
    "Как проходит процедура банкротства?"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: question,
      isUser: true,
      timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setQuestion('');
    setIsLoading(true);

    try {
      const response = await axios.post('/api/consultation', {
        question: question
      });

      const botMessage = {
        id: Date.now() + 1,
        text: response.data.answer,
        disclaimer: response.data.disclaimer,
        isUser: false,
        timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Извините, произошла ошибка при обработке вашего запроса. Пожалуйста, попробуйте позже или обратитесь к нашим специалистам по телефону.',
        isUser: false,
        isError: true,
        timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestedQuestion = (suggestedQ) => {
    setQuestion(suggestedQ);
  };

  return (
    <PageContainer>
      <Container>
        <Header>
          <Title>Юридическая консультация</Title>
          <Subtitle>
            Задайте вопрос о банкротстве физических лиц и получите 
            первичную консультацию от нашего ИИ-помощника
          </Subtitle>
        </Header>

        <ConsultationCard>
          <ChatContainer>
            {messages.length === 0 ? (
              <WelcomeMessage>
                <h3>Добро пожаловать в систему консультаций!</h3>
                <p>
                  Я помогу вам получить первичную информацию о процедуре банкротства 
                  физических лиц в России. Задайте любой вопрос, и я постараюсь дать 
                  подробный ответ.
                </p>
                <p>
                  <strong>Внимание:</strong> Данная консультация носит информационный характер. 
                  Для решения конкретной ситуации рекомендуем обратиться к нашим специалистам.
                </p>
              </WelcomeMessage>
            ) : (
              messages.map(message => (
                <Message key={message.id} isUser={message.isUser}>
                  <MessageIcon isUser={message.isUser}>
                    {message.isUser ? <FaQuestionCircle /> : 
                     message.isError ? <FaExclamationTriangle /> : <FaRobot />}
                  </MessageIcon>
                  <MessageContent className="message-content">
                    <MessageText>{message.text}</MessageText>
                    {message.disclaimer && (
                      <div className="disclaimer">
                        <strong>Важно:</strong> {message.disclaimer}
                      </div>
                    )}
                    <div className="timestamp">{message.timestamp}</div>
                  </MessageContent>
                </Message>
              ))
            )}
            
            {isLoading && (
              <LoadingSpinner>
                <FaSpinner />
                Обрабатываю ваш вопрос...
              </LoadingSpinner>
            )}
          </ChatContainer>

          <InputContainer>
            <InputForm onSubmit={handleSubmit}>
              <QuestionInput
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Введите ваш вопрос о банкротстве..."
                disabled={isLoading}
                rows={2}
              />
              <SubmitButton type="submit" disabled={isLoading || !question.trim()}>
                {isLoading ? <FaSpinner /> : 'Отправить'}
              </SubmitButton>
            </InputForm>

            {messages.length === 0 && (
              <SuggestedQuestions>
                <SuggestedTitle>Популярные вопросы:</SuggestedTitle>
                {suggestedQuestions.map((q, index) => (
                  <QuestionButton 
                    key={index} 
                    onClick={() => handleSuggestedQuestion(q)}
                  >
                    {q}
                  </QuestionButton>
                ))}
              </SuggestedQuestions>
            )}
          </InputContainer>
        </ConsultationCard>
      </Container>
    </PageContainer>
  );
}

export default ConsultationPage;