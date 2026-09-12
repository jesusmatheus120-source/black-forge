// Aviso no topo das páginas legais enquanto a identificação da entidade
// (nome legal, NIF, morada, emails de contacto) não estiver preenchida em
// business.ts.
//
// Existe porque a alternativa é pior: sem isto, os parágrafos que dependem
// desses campos são omitidos e o visitante não percebe porque é que a
// Política de Privacidade não diz quem é o responsável pelo tratamento nem
// para onde escrever. Assim, diz-se explicitamente.
export function LegalIncompleteNotice({ notice }: { notice: string }) {
  return (
    <div
      role="note"
      className="mb-8 rounded-superficie border border-dourado/40 bg-dourado/[0.06] px-5 py-4"
    >
      <p className="text-sm leading-relaxed text-branco-cinza">{notice}</p>
    </div>
  );
}
