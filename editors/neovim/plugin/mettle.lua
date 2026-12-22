vim.filetype.add({ extension = { mettle = 'mettle' } })

vim.api.nvim_create_autocmd('FileType', {
  pattern = 'mettle',
  callback = function(event)
    vim.bo[event.buf].commentstring = '// %s'
    -- highlighting starts only when the mettle parser from m-tree-sitter is installed
    pcall(vim.treesitter.start, event.buf, 'mettle')
  end,
})

vim.lsp.enable('mlsp')
