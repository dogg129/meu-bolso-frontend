import { LegalDocument } from "@/components/legal-document"

export default function PrivacyPage() {
  return (
    <LegalDocument title="Política de Privacidade e Proteção de Dados">
      <section>
        <h2>1. Responsável pelo tratamento</h2>
        <p>
          Controlador dos dados:{" "}
          <strong className="text-foreground">
            Felipe Kauã de Sousa Costa
          </strong>
          .
        </p>
        <p>
          Canal para solicitações de privacidade:{" "}
          <strong className="text-foreground">
            emaildeexemplo@gmail.com
          </strong>
          .
        </p>
        <p>
          Encarregado pelo tratamento:{" "}
          <strong className="text-foreground">
            Não há encarregado pelo tratamento de dados pessoais formalmente
            designado para este projeto.
          </strong>
        </p>
        <p>
          O responsável deve manter essas informações atualizadas.
        </p>
      </section>

      <section>
        <h2>2. Dados tratados</h2>
        <p>Conforme as funcionalidades atuais, o sistema pode tratar:</p>
        <ul>
          <li>
            <strong className="text-foreground">Cadastro:</strong> nome, e-mail,
            identificador da conta, estado de verificação do e-mail e datas de
            criação e atualização. O modelo também prevê imagem de perfil
            opcional, mas o formulário atual não a solicita. A senha é
            transformada pela biblioteca de autenticação em um hash antes de
            ser armazenada na conta.
          </li>
          <li>
            <strong className="text-foreground">Autenticação e sessão:</strong>{" "}
            identificadores e token de sessão, datas de criação, atualização e
            expiração. O modelo também prevê endereço IP e agente do navegador
            como campos opcionais, que podem ser preenchidos conforme a
            requisição. Há ainda um modelo para códigos de verificação, mas o
            projeto não configura envio de e-mail nem verificação de endereço
            no cadastro.
          </li>
          <li>
            <strong className="text-foreground">Categorias e movimentações:</strong>{" "}
            nomes de categorias, descrição, tipo, valor e data de receitas e
            despesas, além do vínculo com a conta e das datas de criação e
            atualização.
          </li>
          <li>
            <strong className="text-foreground">Dados técnicos de erro:</strong>{" "}
            erros podem ser escritos no terminal/log do servidor para diagnóstico.
            O projeto não define uma política própria de retenção desses logs;
            a configuração da hospedagem pode manter registros adicionais.
          </li>
        </ul>
        <p>
          O fluxo configurado não solicita dados bancários, cartões, documentos
          de identificação ou acesso a contas financeiras. Não há integração
          implementada com bancos, serviços de pagamento, publicidade,
          analytics ou envio de e-mails.
        </p>
      </section>

      <section>
        <h2>3. Finalidades e bases legais</h2>
        <p>
          As bases legais abaixo refletem as finalidades funcionais identificadas
          no projeto. O controlador deve confirmá-las para a operação concreta
          do serviço; o aceite dos documentos não é consentimento genérico para
          todo tratamento.
        </p>
        <ul>
          <li>
            <strong className="text-foreground">Criar e administrar a conta, autenticar e manter a sessão:</strong>{" "}
            execução de contrato ou de procedimentos preliminares relacionados
            a contrato, a pedido do titular (art. 7º, V, da LGPD), quando
            necessário para prestar o serviço solicitado.
          </li>
          <li>
            <strong className="text-foreground">Armazenar categorias e movimentações e apresentar filtros e resumos:</strong>{" "}
            execução de contrato ou de procedimentos preliminares (art. 7º, V),
            quando esses dados forem necessários para disponibilizar as
            funcionalidades solicitadas pelo titular.
          </li>
          <li>
            <strong className="text-foreground">Diagnosticar erros:</strong>{" "}
            erros técnicos são enviados ao log do servidor, mas o código não
            estabelece base legal, retenção ou acesso específico para esses
            registros. O controlador deve definir e documentar esses aspectos
            antes da operação pública; não se presume consentimento nem legítimo
            interesse.
          </li>
          <li>
            <strong className="text-foreground">Cumprir obrigação legal ou regulatória:</strong>{" "}
            art. 7º, II, somente quando existir obrigação específica aplicável.
            O projeto não define prazo ou obrigação legal de retenção.
          </li>
        </ul>
        <p>
          O código não documenta uma avaliação de legítimo interesse. Essa base
          só deve ser considerada após confirmar finalidade, necessidade,
          expectativas do titular e salvaguardas pertinentes.
        </p>
      </section>

      <section>
        <h2>4. Armazenamento e compartilhamento</h2>
        <p>
          Os dados da aplicação são persistidos em PostgreSQL, acessado pelo
          servidor por meio do Prisma. O endereço e o local físico do banco
          dependem da configuração de implantação; no ambiente local de
          desenvolvimento, pode ser usado o PostgreSQL definido no Docker
          Compose.
        </p>
        <p>
          O código não integra provedores de analytics, anúncios, bancos,
          pagamentos ou e-mail. A infraestrutura de hospedagem da aplicação e
          do PostgreSQL pode processar dados técnicos necessários à operação.
          O fornecedor, a localização dos dados, os suboperadores e as condições
          contratuais não são definidos pelo código e devem ser informados pelo
          responsável conforme o ambiente efetivamente utilizado.
        </p>
      </section>

      <section>
        <h2>5. Retenção e exclusão</h2>
        <p>
          O projeto não define prazo de retenção para contas, categorias,
          movimentações ou logs e não possui rotina de exclusão automática
          identificada. O usuário pode excluir movimentações pela interface e
          categorias que não tenham movimentações vinculadas. Os demais dados
          da conta permanecem no banco até serem removidos pelo responsável
          pela infraestrutura; não há exclusão de conta pela interface.
        </p>
        <p>
          As sessões possuem uma data de expiração para controle de validade,
          mas não há prazo de remoção física de sessões expiradas especificado
          nesta aplicação. Também não existe exclusão de conta pela interface.
          Solicitações devem ser encaminhadas ao canal de contato acima, após
          seu preenchimento, e avaliadas conforme a LGPD e eventuais obrigações
          legais de conservação.
        </p>
      </section>

      <section>
        <h2>6. Como protegemos seus dados</h2>
        <p>
          A privacidade e a segurança das informações são importantes para o
          funcionamento do Meu Bolso. Os mecanismos confirmados no projeto são:
        </p>
        <ul>
          <li>
            Autenticação por e-mail e senha gerenciada pelo Better Auth. A
            biblioteca gera um hash da senha antes de gravar a credencial no
            banco.
          </li>
          <li>
            Páginas privadas e operações de servidor exigem uma sessão válida.
          </li>
          <li>
            Consultas e alterações de categorias e movimentações são vinculadas
            ao identificador do usuário autenticado.
          </li>
          <li>
            A relação entre movimentação e categoria no banco exige que ambas
            pertençam ao mesmo usuário.
          </li>
          <li>
            Formulários e operações aplicam validação no servidor antes de
            gravar os dados.
          </li>
          <li>
            Os registros são armazenados no PostgreSQL configurado para a
            aplicação.
          </li>
        </ul>
        <p>
          O código não comprova criptografia do banco em repouso, backups
          automáticos, monitoramento contínuo ou exclusão automática. Esses
          controles dependem da infraestrutura escolhida pelo responsável e não
          são garantidos por esta Política.
        </p>
      </section>

      <section>
        <h2>7. Direitos do titular previstos na LGPD</h2>
        <p>
          Nos termos do art. 18 da LGPD, o titular pode solicitar, observadas as
          condições legais:
        </p>
        <ul>
          <li>Confirmação da existência de tratamento e acesso aos dados.</li>
          <li>Correção de dados incompletos, inexatos ou desatualizados.</li>
          <li>
            Anonimização, bloqueio ou eliminação de dados desnecessários,
            excessivos ou tratados em desconformidade.
          </li>
          <li>
            Eliminação dos dados pessoais tratados com consentimento, ressalvadas
            as hipóteses legais de conservação.
          </li>
          <li>
            Portabilidade dos dados, observadas a regulamentação da ANPD e a
            proteção de segredos comerciais e industriais.
          </li>
          <li>Informação sobre entidades públicas e privadas com as quais houve compartilhamento.</li>
          <li>
            Informação sobre a possibilidade de não fornecer consentimento e
            suas consequências, quando o consentimento for a base legal.
          </li>
          <li>
            Revogação do consentimento, quando essa hipótese legal tiver sido
            utilizada, sem afetar a legalidade do tratamento anterior.
          </li>
          <li>
            Oposição a tratamento irregular e petição perante a ANPD ou órgãos
            de defesa do consumidor, nos termos da lei.
          </li>
        </ul>
        <p>
          O sistema não oferece decisões automatizadas sobre o titular. Caso
          isso venha a mudar, as informações e os direitos aplicáveis deverão
          ser atualizados.
        </p>
      </section>

      <section>
        <h2>8. Como solicitar acesso, correção ou exclusão</h2>
        <p>
          Encaminhe a solicitação pelo canal de contato indicado na seção 1,
          informando o e-mail da conta e o pedido desejado. O responsável poderá
          solicitar informações estritamente necessárias para confirmar a
          titularidade. O projeto não possui atualmente uma tela de
          autoatendimento para exportação ou exclusão de conta; pedidos devem
          ser tratados pelo responsável, respeitando a legislação aplicável.
        </p>
      </section>

      <section>
        <h2>9. Aceite e registro</h2>
        <p>
          No cadastro, a interface exige que a caixa de aceite dos Termos de
          Uso e desta Política esteja marcada, e o servidor rejeita requisições
          de criação de conta que não indiquem esse aceite. Atualmente, o
          sistema não grava no banco um registro do aceite, sua data, seu
          horário ou a versão dos documentos. Portanto, a aplicação não permite
          consultar ou comprovar esses elementos posteriormente. A caixa de
          aceite não substitui a definição da base legal de cada finalidade.
        </p>
      </section>

      <section>
        <h2>10. Atualizações desta Política</h2>
        <p>
          A versão vigente e sua data de atualização serão publicadas nesta
          página. A aplicação não possui mecanismo automático de comunicação de
          alterações; o responsável deve definir como avisará os usuários sobre
          mudanças relevantes.
        </p>
      </section>
    </LegalDocument>
  )
}
