import Link from "next/link"
import { LegalDocument } from "@/components/legal-document"

export default function TermsPage() {
  return (
    <LegalDocument title="Termos de Uso">
      <section>
        <h2>1. Apresentação e finalidade</h2>
        <p>
          O Meu Bolso é uma ferramenta web de controle e organização financeira
          pessoal. Seu uso está sujeito a estes Termos de Uso e à{" "}
          <Link href="/privacy" className="text-primary underline underline-offset-4">
            Política de Privacidade e Proteção de Dados
          </Link>
          .
        </p>
        <p>
          Responsável pela operação do projeto:{" "}
          <strong className="text-foreground">
            Felipe Kauã de Sousa Costa
          </strong>
          .
        </p>
      </section>

      <section>
        <h2>2. Funcionalidades</h2>
        <p>
          A plataforma permite criar uma conta, registrar receitas e despesas,
          organizá-las por categorias, consultar e filtrar movimentações e
          visualizar resumos financeiros por período.
        </p>
      </section>

      <section>
        <h2>3. Conta e utilização</h2>
        <p>
          Para utilizar as áreas privadas, é necessário criar uma conta com nome,
          e-mail e senha, aceitar estes Termos e a Política de Privacidade e
          manter as credenciais de acesso sob controle.
        </p>
        <p>
          O usuário deve fornecer informações verdadeiras, atualizadas e
          relacionadas à sua própria organização financeira. O cadastro não
          autoriza inserir dados de terceiros sem fundamento legal.
        </p>
      </section>

      <section>
        <h2>4. Responsabilidades do usuário</h2>
        <ul>
          <li>Manter a confidencialidade da senha e proteger os dispositivos utilizados para acessar a conta.</li>
          <li>Informar valores, datas, descrições e categorias de forma correta e lícita.</li>
          <li>Revisar os dados e resultados apresentados antes de utilizá-los em decisões pessoais.</li>
          <li>Não tentar acessar contas, dados ou recursos sem autorização nem interferir no funcionamento da plataforma.</li>
        </ul>
      </section>

      <section>
        <h2>5. Natureza e limitações do serviço</h2>
        <p>
          O Meu Bolso é exclusivamente uma ferramenta de controle e organização
          financeira pessoal. Não é uma instituição financeira, não movimenta
          dinheiro, não conecta a contas bancárias e não oferece consultoria
          financeira ou recomendações de investimento.
        </p>
        <p>
          Os resultados dependem das informações inseridas pelo usuário. A
          plataforma não substitui a conferência de extratos, documentos ou
          aconselhamento profissional. A disponibilidade também depende da
          infraestrutura de execução e conexão utilizadas.
        </p>
      </section>

      <section>
        <h2>6. Segurança das credenciais</h2>
        <p>
          Cada usuário é responsável por proteger sua senha e por atividades
          realizadas em sua conta. Se suspeitar de acesso não autorizado, deve
          interromper o uso compartilhado do dispositivo e comunicar o
          responsável pelo projeto pelo canal indicado na Política de
          Privacidade.
        </p>
      </section>

      <section>
        <h2>7. Encerramento da conta</h2>
        <p>
          No momento, a aplicação não oferece uma função de encerramento ou
          exclusão de conta pela interface. Para solicitar o encerramento e
          avaliar a exclusão dos dados, o usuário deve contatar o responsável
          pelo projeto pelo canal indicado na Política de Privacidade. O canal
          ainda está pendente de preenchimento; não há exclusão automática
          configurada.
        </p>
      </section>

      <section>
        <h2>8. Atualizações destes Termos</h2>
        <p>
          A versão vigente será publicada nesta página com a data de atualização.
          O projeto não possui atualmente um mecanismo de aviso de alterações.
          O responsável deve comunicar mudanças relevantes por um canal que
          venha a ser definido e, quando necessário, solicitar novo aceite.
        </p>
      </section>
    </LegalDocument>
  )
}
